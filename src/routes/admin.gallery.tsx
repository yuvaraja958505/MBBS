import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { 
  Plus, Search, Edit2, Trash2, 
  Image as ImageIcon, Loader2, Filter,
  LayoutGrid, List
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/gallery")({
  component: AdminGalleryPage,
});

const gallerySchema = z.object({
  id: z.string().optional(),
  title: z.string().min(2, "Title is required"),
  image_url: z.string().url("Valid image URL is required").or(z.string().min(1)),
  category: z.string().min(1, "Category is required"),
});

type GalleryFormValues = z.infer<typeof gallerySchema>;

const categories = ["Campus", "Events", "Students", "Infrastructure", "General"];

function AdminGalleryPage() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const form = useForm<GalleryFormValues>({
    resolver: zodResolver(gallerySchema),
    defaultValues: {
      title: "",
      image_url: "",
      category: "General",
    },
  });

  const fetchGallery = async () => {
    setLoading(true);
    try {
      const response = await fetch("/admin/gallery.php");
      const data = await response.json();
      if (data.success) {
        setItems(data.data);
      }
    } catch (error) {
      toast.error("Failed to load gallery items");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  useEffect(() => {
    if (editingItem) {
      form.reset({
        ...editingItem,
      });
    } else {
      form.reset({
        title: "",
        image_url: "",
        category: "General",
      });
    }
  }, [editingItem, open]);

  const [uploading, setUploading] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);

    const formData = new FormData();
    formData.append("image", file);

    try {
      const response = await fetch("/admin/upload.php", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      if (data.success) {
        form.setValue("image_url", data.url);
        toast.success("Image uploaded successfully!");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Error uploading image");
    } finally {
      setUploading(false);
    }
  };

  const onSubmit = async (values: GalleryFormValues) => {
    try {
      const response = await fetch("/admin/gallery.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingItem ? { ...values, id: editingItem.id } : values),
      });
      const data = await response.json();
      if (data.success) {
        toast.success(data.message);
        setOpen(false);
        setEditingItem(null);
        fetchGallery();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Error saving gallery item");
    }
  };

  const deleteItem = async (id: number) => {
    if (!confirm("Are you sure you want to delete this image?")) return;
    try {
      const response = await fetch(`/admin/gallery.php?id=${id}`, {
        method: "DELETE",
      });
      const data = await response.json();
      if (data.success) {
        toast.success(data.message);
        fetchGallery();
      }
    } catch (error) {
      toast.error("Error deleting gallery item");
    }
  };

  const filtered = items.filter(item => 
    item.title.toLowerCase().includes(search.toLowerCase()) || 
    item.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-primary tracking-tight">Gallery Management</h1>
          <p className="text-muted-foreground mt-1 text-sm font-medium">Manage images for the public gallery showcase.</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditingItem(null)} className="rounded-xl bg-primary hover:bg-primary/90 text-white shadow-elegant font-semibold h-11 px-6">
              <Plus className="w-5 h-5 mr-2" /> Add Image
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-xl rounded-3xl border-gold/20 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-primary">{editingItem ? "Edit Image" : "Add New Image"}</DialogTitle>
              <DialogDescription>Fill in the details below to add an image to the gallery.</DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 py-4">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-bold">Image Title</FormLabel>
                      <FormControl><Input placeholder="e.g. Modern Library" className="rounded-xl border-gold/10" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-bold">Category</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="rounded-xl border-gold/10">
                            <SelectValue placeholder="Select a category" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="rounded-xl">
                          {categories.map(cat => (
                            <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="image_url"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-bold">Upload Image</FormLabel>
                      <FormControl>
                        <div className="space-y-4">
                          <div className="flex items-center gap-4">
                            <Input 
                              type="file" 
                              accept="image/*" 
                              onChange={handleFileUpload} 
                              disabled={uploading}
                              className="rounded-xl border-gold/10 cursor-pointer file:bg-primary file:text-white file:border-none file:rounded-lg file:px-4 file:py-1 file:mr-4 file:font-bold hover:file:bg-primary/90"
                            />
                            {uploading && <Loader2 className="w-5 h-5 animate-spin text-gold" />}
                          </div>
                          {field.value && (
                            <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-gold/20 shadow-sm">
                              <img src={field.value} alt="Preview" className="w-full h-full object-cover" />
                            </div>
                          )}
                          <Input type="hidden" {...field} />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <DialogFooter className="pt-4">
                  <Button type="button" variant="outline" onClick={() => setOpen(false)} className="rounded-xl">Cancel</Button>
                  <Button type="submit" className="rounded-xl bg-gold text-primary font-bold shadow-gold px-8">Save Image</Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl shadow-sm border border-gold/5">
        <div className="relative w-full md:max-w-xs">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search by title or category..." 
            className="pl-10 h-10 bg-gray-50 border-none rounded-xl focus-visible:ring-1 focus-visible:ring-gold"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <Button 
            variant={viewMode === "grid" ? "default" : "outline"} 
            size="icon" 
            onClick={() => setViewMode("grid")}
            className={`rounded-xl ${viewMode === "grid" ? "bg-gold text-primary shadow-gold" : "border-gold/10 text-muted-foreground"}`}
          >
            <LayoutGrid className="w-4 h-4" />
          </Button>
          <Button 
            variant={viewMode === "list" ? "default" : "outline"} 
            size="icon" 
            onClick={() => setViewMode("list")}
            className={`rounded-xl ${viewMode === "list" ? "bg-gold text-primary shadow-gold" : "border-gold/10 text-muted-foreground"}`}
          >
            <List className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl shadow-sm">
          <Loader2 className="w-10 h-10 animate-spin text-gold" />
          <p className="text-muted-foreground mt-4 font-medium">Fetching gallery items...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-dashed border-gold/20">
          <ImageIcon className="w-12 h-12 mx-auto text-gold/30 mb-4" />
          <p className="text-muted-foreground font-medium">No images found in the gallery.</p>
          <Button variant="link" onClick={() => setOpen(true)} className="text-gold mt-2 font-bold">Add your first image</Button>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((item) => (
            <Card key={item.id} className="group overflow-hidden rounded-3xl border-none shadow-sm hover:shadow-xl transition-all duration-500 bg-white">
              <div className="relative aspect-square overflow-hidden">
                <img src={item.image_url} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  <Button 
                    variant="white" 
                    size="icon" 
                    className="rounded-xl shadow-lg hover:bg-gold hover:text-white transition-colors"
                    onClick={() => {
                      setEditingItem(item);
                      setOpen(true);
                    }}
                  >
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="destructive" 
                    size="icon" 
                    className="rounded-xl shadow-lg"
                    onClick={() => deleteItem(item.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-bold text-primary border border-gold/20 shadow-sm uppercase tracking-widest">
                    {item.category}
                  </span>
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="font-bold text-primary truncate">{item.title}</h3>
                <p className="text-[10px] text-muted-foreground mt-1 flex items-center gap-1 uppercase font-bold tracking-tighter">
                   Added on {new Date(item.created_at).toLocaleDateString()}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="border-none shadow-sm rounded-3xl overflow-hidden">
          <CardContent className="p-0">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50 text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
                  <th className="px-8 py-4">Image</th>
                  <th className="px-8 py-4">Title</th>
                  <th className="px-8 py-4">Category</th>
                  <th className="px-8 py-4">Date</th>
                  <th className="px-8 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-8 py-4">
                      <img src={item.image_url} alt={item.title} className="w-12 h-12 rounded-xl object-cover border border-gold/10" />
                    </td>
                    <td className="px-8 py-4">
                      <span className="text-sm font-bold text-primary">{item.title}</span>
                    </td>
                    <td className="px-8 py-4">
                      <span className="px-3 py-1 bg-gold/10 rounded-full text-[10px] font-bold text-gold uppercase tracking-widest">
                        {item.category}
                      </span>
                    </td>
                    <td className="px-8 py-4 text-xs text-muted-foreground font-medium">
                      {new Date(item.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-8 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button 
                          variant="outline" 
                          size="icon" 
                          className="w-9 h-9 rounded-xl border-gold/10 text-primary hover:bg-gold hover:text-white transition-all"
                          onClick={() => {
                            setEditingItem(item);
                            setOpen(true);
                          }}
                        >
                          <Edit2 className="w-4 h-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="icon" 
                          className="w-9 h-9 rounded-xl border-red-100 text-red-500 hover:bg-red-500 hover:text-white transition-all"
                          onClick={() => deleteItem(item.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
