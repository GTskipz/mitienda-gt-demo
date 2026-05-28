import { PackagePlus, PackageSearch, TriangleAlert } from "lucide-react";
import { Table, type TableColumn } from "../components/Table";
import { inventoryProducts } from "../data/inventory";
import type { InventoryProduct } from "../types";

const lowStockProducts = inventoryProducts.filter((product) => product.currentStock <= product.minStock);

const inventoryColumns: TableColumn<InventoryProduct>[] = [
  {
    key: "product",
    header: "Producto",
    render: (product) => (
      <div>
        <p className="font-medium text-slate-900">{product.name}</p>
        <p className="mt-1 text-xs text-slate-500">{product.category}</p>
      </div>
    )
  },
  {
    key: "stock",
    header: "Stock actual",
    render: (product) => {
      const isLow = product.currentStock <= product.minStock;

      return (
        <div className="flex items-center gap-2">
          <span className={`text-sm font-semibold ${isLow ? "text-red-700" : "text-slate-800"}`}>
            {product.currentStock} {product.unit}
          </span>
          {isLow && (
            <span className="inline-flex items-center gap-1 rounded-2xl bg-red-50 px-2 py-1 text-xs font-semibold text-red-700">
              <TriangleAlert className="h-3.5 w-3.5" />
              Bajo
            </span>
          )}
        </div>
      );
    }
  },
  {
    key: "minimum",
    header: "Minimo",
    render: (product) => (
      <span className="text-slate-600">
        {product.minStock} {product.unit}
      </span>
    )
  },
  {
    key: "cost",
    header: "Costo",
    render: (product) => <span className="font-medium text-slate-700">{product.cost}</span>
  },
  {
    key: "supplier",
    header: "Proveedor",
    render: (product) => <span className="text-slate-600">{product.supplier}</span>
  }
];

export function InventoryPage() {
  return (
    <>
      <section className="surface-card p-6 animate-rise-in sm:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="eyebrow bg-blue-50 text-primary">
              Control de Inventario
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950">
              Control inteligente de productos de la tienda
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
              Mira que productos tienes disponibles y cuales necesitan compra pronto.
            </p>
          </div>

          <button
            className="primary-action"
            type="button"
          >
            <PackagePlus className="h-4 w-4" />
            Agregar producto
          </button>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-3 animate-soft-in animate-delay-100">
        <div className="surface-card surface-card-hover group p-5">
          <div className="icon-tile bg-slate-100 text-slate-700">
            <PackageSearch className="h-5 w-5" />
          </div>
          <p className="mt-4 text-sm font-medium text-slate-500">Productos registrados</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight">{inventoryProducts.length}</p>
        </div>

        <div className="rounded-2xl border border-red-100 bg-red-50 p-5 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg group">
          <div className="icon-tile bg-card text-red-700">
            <TriangleAlert className="h-5 w-5" />
          </div>
          <p className="mt-4 text-sm font-medium text-red-700">Bajo inventario</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-red-800">{lowStockProducts.length}</p>
        </div>

        <div className="rounded-2xl border border-green-100 bg-green-50 p-5 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg group">
          <div className="icon-tile bg-card text-secondary">
            <PackagePlus className="h-5 w-5" />
          </div>
          <p className="mt-4 text-sm font-medium text-secondary">Listos para vender</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-green-800">
            {inventoryProducts.length - lowStockProducts.length}
          </p>
        </div>
      </section>

      <section className="surface-card p-6 animate-soft-in animate-delay-200">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-semibold tracking-tight">Inventario activo</h3>
            <p className="mt-1 text-sm text-slate-500">Los productos en rojo estan por debajo del stock minimo.</p>
          </div>
        </div>

        <div className="mt-5">
          <Table columns={inventoryColumns} data={inventoryProducts} getRowKey={(product) => product.id} />
        </div>
      </section>
    </>
  );
}
