import Image from "next/image";
import { menuData } from "@/lib/menu-data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import MenuItemCard from "@/components/MenuItemCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === "hero");

  return (
    <div className="flex flex-col">
      <section className="relative h-[50vh] w-full text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center">
          <h1 className="font-headline text-5xl font-bold tracking-tight md:text-7xl">
            Welcome to PlatePilot
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl">
            Your culinary journey starts here. Delicious food, delivered fast.
          </p>
        </div>
      </section>

      <section id="menu" className="container mx-auto px-4 py-16">
        <h2 className="mb-12 text-center font-headline text-4xl font-bold">Our Menu</h2>
        <Tabs defaultValue={menuData[0].name} className="w-full">
          <TabsList className="mb-8 grid w-full grid-cols-2 md:grid-cols-4">
            {menuData.map((category) => (
              <TabsTrigger key={category.name} value={category.name}>{category.name}</TabsTrigger>
            ))}
          </TabsList>
          {menuData.map((category) => (
            <TabsContent key={category.name} value={category.name}>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {category.items.map((item) => (
                  <MenuItemCard key={item.id} item={item} />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </section>
    </div>
  );
}
