<?php

namespace App\Http\Controllers;

use App\Models\Event;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use App\Models\Category;
use App\Support\ImagenEvento;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class EventController extends Controller
{
    public function index(Request $request)
    {
        $busqueda = trim((string) $request->query('busqueda', ''));
        $categoria = (string) $request->query('categoria', 'Todos');

        $datosFiltros = $this->validarFiltros($request);

        $precioMin = $datosFiltros['precio_min'] ?? '';
        $precioMax = $datosFiltros['precio_max'] ?? '';
        $fechaDesde = $datosFiltros['fecha_desde'] ?? '';
        $fechaHasta = $datosFiltros['fecha_hasta'] ?? '';

        $consulta = Event::query();

        if ($busqueda !== '') {
            $consulta->where('title', 'like', '%' . $busqueda . '%');
        }

        if ($categoria !== 'Todos') {
            $consulta->where('category', $categoria);
        }

        if ($precioMin !== '') {
            $consulta->where('price', '>=', $precioMin);
        }

        if ($precioMax !== '') {
            $consulta->where('price', '<=', $precioMax);
        }

        if ($fechaDesde !== '') {
            $consulta->where('date', '>=', $fechaDesde);
        }

        if ($fechaHasta !== '') {
            $consulta->where('date', '<=', $fechaHasta);
        }

        $events = $consulta->orderBy('date')->orderBy('id')
            ->paginate(6)->withQueryString();

        $categorias = Event::select('category')->distinct()
            ->orderBy('category')->pluck('category');

        return Inertia::render('Events/Index', [
            'events' => $events,
            'categorias' => $categorias,
            'filtros' => [
                'busqueda' => $busqueda,
                'categoria' => $categoria,
                'precio_min' => $precioMin,
                'precio_max' => $precioMax,
                'fecha_desde' => $fechaDesde,
                'fecha_hasta' => $fechaHasta,
            ],
        ]);
    }
    public function show(Request $request, string $id)
    {
        $event = Event::findOrFail($id);

        return Inertia::render('Events/Show', [
            'event' => $event,
            'volverAlPanel' => $request->query('origen') === 'dashboard'
                && gate::allows('viewAny', Event::class),
        ]);
    }
    public function create()
    {
        Gate::authorize('create', Event::class);
        return Inertia::render('Events/Create', [
            'categorias' => Category::orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function store(Request $request)
    {
        Gate::authorize('create', Event::class);

        $datos = $this->validarTaller($request);
        $categoria = Category::findOrFail($datos['category_id']);

        $datos['user_id'] = $request->user()->id;
        $datos['category'] = $categoria->name;
        $datos['image'] = ImagenEvento::guardar($request->file('image'));

        if ($datos['image'] === '/storage/') {
            throw ValidationException::withMessages([
                'image' => 'No se pudo guardar la imagen. Intentá nuevamente.',
            ]);
        }

        try {
            $event = DB::transaction(function () use ($datos) {
                return Event::create($datos);
            });
        } catch (\Throwable $error) {
            ImagenEvento::eliminar($datos['image']);
            throw $error;
        }

        return redirect('/eventos/' . $event->id . '?origen=dashboard', 303);
    }

    public function edit(string $id)
    {
        $event = Event::findOrFail($id);
        Gate::authorize('update', $event);

        return Inertia::render('Events/Edit', [
            'event' => $event,
            'categorias' => Category::orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function update(Request $request, string $id)
    {
        $event = Event::findOrFail($id);
        Gate::authorize('update', $event);

        $datos = $this->validarTaller($request, true);
        $categoria = Category::findOrFail($datos['category_id']);

        $datos['category'] = $categoria->name;

        $imagenAnterior = $event->image;
        $imagenNueva = null;

        unset($datos['image']);

        if ($request->hasFile('image')) {
            $imagenNueva = ImagenEvento::guardar($request->file('image'));

            if ($imagenNueva === '/storage/') {
                throw ValidationException::withMessages([
                    'image' => 'No se pudo guardar la imagen. Intentá nuevamente.',
                ]);
            }

            $datos['image'] = $imagenNueva;
        }

        try {
            DB::transaction(function () use ($event, $datos) {
                $event->update($datos);
            });
        } catch (\Throwable $error) {
            if ($imagenNueva !== null) {
                ImagenEvento::eliminar($imagenNueva);
            }

            throw $error;
        }

        if ($imagenNueva !== null && $imagenAnterior !== $imagenNueva) {
            ImagenEvento::eliminar($imagenAnterior);
        }

        return redirect('/eventos/' . $event->id . '?origen=dashboard', 303);
    }

    public function destroy(string $id)
    {
        $event = Event::findOrFail($id);
        Gate::authorize('delete', $event);

        $imagen = $event->image;

        DB::transaction(function () use ($event) {
            $event->delete();
        });

        ImagenEvento::eliminar($imagen);

        $destino = Gate::allows('viewAny', Event::class)
            ? '/dashboard'
            : '/eventos';

        return redirect($destino, 303);
    }

    private function validarTaller(Request $request, bool $esEdicion = false): array
    {
        $titulo = [
            'reglas' => ['required', 'string', 'max:255'],
            'mensajes' => [
                'title.required' => 'Ingresá el título del taller.',
                'title.string' => 'El título debe ser un texto.',
                'title.max' => 'El título no puede superar los 255 caracteres.',
            ],
        ];

        $descripcion = [
            'reglas' => ['required', 'string', 'max:5000'],
            'mensajes' => [
                'description.required' => 'Ingresá una descripción.',
                'description.string' => 'La descripción debe ser un texto.',
                'description.max' => 'La descripción no puede superar los 5000 caracteres.',
            ],
        ];

        $categoria = [
            'reglas' => ['required', 'integer', 'exists:categories,id'],
            'mensajes' => [
                'category_id.required' => 'Seleccioná una categoría.',
                'category_id.integer' => 'Seleccioná una categoría válida.',
                'category_id.exists' => 'La categoría seleccionada no existe.',
            ],
        ];

        $fecha = [
            'reglas' => ['required', 'date_format:Y-m-d'],
            'mensajes' => [
                'date.required' => 'Ingresá la fecha del taller.',
                'date.date_format' => 'Ingresá una fecha válida.',
            ],
        ];

        $ubicacion = [
            'reglas' => ['required', 'string', 'max:255'],
            'mensajes' => [
                'location.required' => 'Ingresá la ubicación del taller.',
                'location.string' => 'La ubicación debe ser un texto.',
                'location.max' => 'La ubicación no puede superar los 255 caracteres.',
            ],
        ];

        $precio = [
            'reglas' => ['required', 'numeric', 'min:0', 'max:99999999.99', 'decimal:0,2'],
            'mensajes' => [
                'price.required' => 'Ingresá el precio del taller.',
                'price.numeric' => 'Ingresá un precio válido.',
                'price.min' => 'El precio no puede ser negativo.',
                'price.max' => 'El precio no puede superar los 99.999.999,99.',
                'price.decimal' => 'El precio puede tener hasta dos decimales.',
            ],
        ];

        $imagen = [
            'reglas' => [
                $esEdicion ? 'nullable' : 'required',
                'image',
                'mimes:jpg,jpeg,png,webp',
                'max:2048',
            ],
            'mensajes' => [
                'image.required' => 'Seleccioná una imagen.',
                'image.image' => 'El archivo debe ser una imagen.',
                'image.mimes' => 'La imagen debe ser JPG, PNG o WebP.',
                'image.max' => 'La imagen no puede superar los 2 MB.',
                'image.uploaded' => 'No se pudo cargar la imagen.',
            ],
        ];

        return $request->validate([
            'title' => $titulo['reglas'],
            'description' => $descripcion['reglas'],
            'category_id' => $categoria['reglas'],
            'date' => $fecha['reglas'],
            'location' => $ubicacion['reglas'],
            'price' => $precio['reglas'],
            'image' => $imagen['reglas'],
        ], array_merge(
            $titulo['mensajes'],
            $descripcion['mensajes'],
            $categoria['mensajes'],
            $fecha['mensajes'],
            $ubicacion['mensajes'],
            $precio['mensajes'],
            $imagen['mensajes']
        ));
    }

    private function validarFiltros(Request $request): array
    {
        $reglas = [
            'precio_min' => ['nullable', 'numeric', 'min:0', 'max:99999999.99', 'decimal:0,2'],
            'precio_max' => ['nullable', 'numeric', 'min:0', 'max:99999999.99', 'decimal:0,2'],
            'fecha_desde' => ['nullable', 'date_format:Y-m-d'],
            'fecha_hasta' => ['nullable', 'date_format:Y-m-d'],
        ];

        if ($request->filled('precio_min')) {
            $reglas['precio_max'][] = 'gte:precio_min';
        }

        if ($request->filled('fecha_desde')) {
            $reglas['fecha_hasta'][] = 'after_or_equal:fecha_desde';
        }

        return $request->validate($reglas, [
            'numeric' => 'Ingresá un precio válido.',
            'min' => 'El precio no puede ser negativo.',
            'max' => 'El precio no puede superar los 99.999.999,99.',
            'decimal' => 'El precio puede tener hasta dos decimales.',
            'gte' => 'El precio máximo debe ser mayor o igual al mínimo.',
            'date_format' => 'Ingresá una fecha válida.',
            'after_or_equal' => 'La fecha final debe ser igual o posterior a la inicial.',
        ]);
    }
}
