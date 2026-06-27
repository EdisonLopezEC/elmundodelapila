import Link from "next/link";
import { ArrowLeft, BatteryFull, Watch, Sparkles, ShoppingBag } from "lucide-react";
import { supabase } from "@/utils/supabase";

export const revalidate = 0; // Fetch fresh data on every request

export default async function Catalog() {
    const { data: products, error } = await supabase
        .from('products')
        .select('*')
        .order('category', { ascending: true });

    const getCategoryIcon = (category: string) => {
        switch (category) {
            case 'Baterías y Pilas': return <BatteryFull className="w-5 h-5" />;
            case 'Relojería': return <Watch className="w-5 h-5" />;
            case 'Joyería y Bisutería': return <Sparkles className="w-5 h-5" />;
            case 'Artículos de Bazar': return <ShoppingBag className="w-5 h-5" />;
            default: return <ShoppingBag className="w-5 h-5" />;
        }
    };

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="sticky top-0 w-full z-50 glass border-b border-foreground/5 py-4">
                <div className="container mx-auto px-4 flex items-center justify-between">
                    <Link
                        href="/"
                        className="flex items-center gap-2 text-foreground/80 hover:text-primary-500 font-bold transition-colors"
                    >
                        <ArrowLeft size={20} />
                        Volver
                    </Link>
                    <div className="font-black text-xl tracking-tighter text-foreground">
                        EL MUNDO <span className="text-primary-500">DE LA PILA</span>
                    </div>
                    <div className="w-[84px]"></div>{/* Spacer for centering */}
                </div>
            </header>

            {/* Catalog Content */}
            <main className="container mx-auto px-4 py-16">
                <div className="mb-12 text-center">
                    <h1 className="text-4xl md:text-5xl font-black text-foreground mb-4">Catálogo de Productos</h1>
                    <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                        Explora nuestra colección completa. Todos estos productos son obtenidos directamente desde la base de datos de Supabase en tiempo real.
                    </p>
                </div>

                {error ? (
                    <div className="text-center p-8 bg-red-500/10 text-red-500 rounded-2xl border border-red-500/20 max-w-lg mx-auto">
                        <p className="font-bold mb-2">Error al cargar productos</p>
                        <p className="text-sm">{error.message}</p>
                    </div>
                ) : products && products.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {products.map((product: any) => (
                            <div key={product.id} className="glass p-6 rounded-3xl border border-foreground/5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full bg-white/50 dark:bg-black/50">
                                <div className="flex items-center gap-3 mb-4 text-primary-600 bg-primary-500/10 w-fit px-3 py-1.5 rounded-full text-sm font-semibold">
                                    {getCategoryIcon(product.category)}
                                    <span>{product.category}</span>
                                </div>

                                <h3 className="text-xl font-bold text-foreground mb-2 line-clamp-2">
                                    {product.name}
                                </h3>

                                <p className="text-foreground/70 text-sm mb-6 flex-grow">
                                    {product.description || "Sin descripción adicional."}
                                </p>

                                <div className="mt-auto pt-4 border-t border-foreground/10 flex items-end justify-between">
                                    <div>
                                        <span className="text-xs text-foreground/50 font-medium uppercase tracking-wider block mb-1">Precio</span>
                                        <span className="text-2xl font-black text-foreground">${Number(product.price).toFixed(2)}</span>
                                    </div>
                                    <button className="px-4 py-2 bg-foreground text-background font-bold rounded-xl text-sm hover:opacity-80 transition-opacity">
                                        Detalles
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-24 glass rounded-3xl border border-foreground/5">
                        <h3 className="text-xl font-bold text-foreground mb-2">No hay productos disponibles</h3>
                        <p className="text-foreground/70">Aún no se han agregado productos a esta categoría.</p>
                    </div>
                )}
            </main>
        </div>
    );
}
