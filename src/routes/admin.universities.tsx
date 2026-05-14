import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { 
  Plus, Search, Edit2, Trash2, Globe, Clock, 
  DollarSign, ShieldCheck, GraduationCap, 
  MoreHorizontal, Loader2, ExternalLink, FileText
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
import { Checkbox } from "@/components/ui/checkbox";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/universities")({
  component: AdminUniversitiesPage,
});

const uniSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2, "Name is required"),
  slug: z.string().min(2, "Slug is required"),
  description: z.string().optional().nullable(),
  country: z.string().min(2, "Country is required"),
  duration: z.string().min(1, "Duration is required"),
  fee: z.string().min(1, "Fee is required"),
  ranking: z.string().optional().nullable(),
  students: z.string().optional().nullable(),
  image_url: z.string().url("Valid image URL is required").or(z.string().min(1)),
  pdf_url: z.string().optional().nullable(),
  is_nmc_approved: z.boolean().default(true),
});

type UniFormValues = z.infer<typeof uniSchema>;

function AdminUniversitiesPage() {
  const [universities, setUniversities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editingUni, setEditingUni] = useState<any>(null);
  const [search, setSearch] = useState("");

  const form = useForm<UniFormValues>({
    resolver: zodResolver(uniSchema),
    defaultValues: {
      name: "",
      slug: "",
      description: "",
      country: "",
      duration: "6 Years",
      fee: "",
      ranking: "",
      students: "",
      image_url: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=800",
      pdf_url: "",
      is_nmc_approved: true,
    },
  });

  const fetchUniversities = async () => {
    setLoading(true);
    try {
      const response = await fetch("/admin/universities.php");
      const data = await response.json();
      if (data.success) {
        setUniversities(data.data);
      }
    } catch (error) {
      toast.error("Failed to load universities");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUniversities();
  }, []);

  useEffect(() => {
    if (editingUni) {
      form.reset({
        ...editingUni,
        description: editingUni.description || "",
        ranking: editingUni.ranking || "",
        students: editingUni.students || "",
        pdf_url: editingUni.pdf_url || "",
        is_nmc_approved: !!editingUni.is_nmc_approved,
      });
    } else {
      form.reset({
        name: "",
        slug: "",
        description: "",
        country: "",
        duration: "6 Years",
        fee: "",
        ranking: "",
        students: "",
        image_url: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=800",
        is_nmc_approved: true,
      });
    }
  }, [editingUni, open]);

  // Auto-generate slug from name
  const name = form.watch("name");
  useEffect(() => {
    if (name) {
      const slug = name.toLowerCase().trim().replace(/ /g, "-").replace(/[^\w-]+/g, "");
      form.setValue("slug", slug);
    }
  }, [name]);

  const [uploading, setUploading] = useState(false);
  const [pdfUploading, setPdfUploading] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: "image" | "pdf") => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (type === "image") setUploading(true);
    else setPdfUploading(true);

    const formData = new FormData();
    formData.append("image", file); // Backend expects "image" key for now, but I've updated it to allow pdf

    try {
      const response = await fetch("/admin/upload.php", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      if (data.success) {
        if (type === "image") form.setValue("image_url", data.url);
        else form.setValue("pdf_url", data.url);
        toast.success(`${type === "image" ? "Image" : "PDF"} uploaded successfully!`);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(`Error uploading ${type}`);
    } finally {
      if (type === "image") setUploading(false);
      else setPdfUploading(false);
    }
  };

  const onSubmit = async (values: UniFormValues) => {
    try {
      const response = await fetch("/admin/universities.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingUni ? { ...values, id: editingUni.id } : values),
      });
      const data = await response.json();
      if (data.success) {
        toast.success(data.message);
        setOpen(false);
        setEditingUni(null);
        fetchUniversities();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Error saving university");
    }
  };

  const deleteUni = async (id: number) => {
    if (!confirm("Are you sure you want to delete this university?")) return;
    try {
      const response = await fetch("/admin/universities.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, action: "delete" }),
      });
      const data = await response.json();
      if (data.success) {
        toast.success(data.message);
        fetchUniversities();
      }
    } catch (error) {
      toast.error("Error deleting university");
    }
  };

  const filtered = universities.filter(u => 
    u.name.toLowerCase().includes(search.toLowerCase()) || 
    u.country.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-primary tracking-tight">University Management</h1>
          <p className="text-muted-foreground mt-1 text-sm font-medium">Add, edit, or remove universities from the portal.</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditingUni(null)} className="rounded-xl bg-primary hover:bg-primary/90 text-white shadow-elegant font-semibold h-11 px-6">
              <Plus className="w-5 h-5 mr-2" /> Add University
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border-gold/20 shadow-2xl">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-primary">{editingUni ? "Edit University" : "Add New University"}</DialogTitle>
              <DialogDescription>Fill in the details below to update the university listings.</DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 py-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-bold">University Name</FormLabel>
                        <FormControl><Input placeholder="e.g. Tver State Medical University" className="rounded-xl border-gold/10" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="country"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-bold">Country</FormLabel>
                        <FormControl><Input placeholder="e.g. Russia" className="rounded-xl border-gold/10" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="duration"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-bold">Duration</FormLabel>
                        <FormControl><Input placeholder="e.g. 6 Years" className="rounded-xl border-gold/10" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-bold">About University</FormLabel>
                      <FormControl>
                        <textarea 
                          {...field}
                          className="flex min-h-[120px] w-full rounded-xl border border-gold/10 bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                          placeholder="Describe the university, its history, and facilities..."
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="fee"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-bold">Total Fee Info</FormLabel>
                        <FormControl><Input placeholder="e.g. ₹22 L (Total)" className="rounded-xl border-gold/10" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="ranking"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-bold">Ranking/Status</FormLabel>
                        <FormControl><Input placeholder="e.g. Top 10 in Russia" className="rounded-xl border-gold/10" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="students"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-bold">Student Count Info</FormLabel>
                        <FormControl><Input placeholder="e.g. 1500+ Indian Students" className="rounded-xl border-gold/10" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="image_url"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-bold">University Image</FormLabel>
                      <FormControl>
                        <div className="space-y-4">
                          <div className="flex items-center gap-4">
                            <Input 
                              type="file" 
                              accept="image/*" 
                              onChange={(e) => handleFileUpload(e, "image")} 
                              disabled={uploading}
                              className="rounded-xl border-gold/10 cursor-pointer file:bg-primary file:text-white file:border-none file:rounded-lg file:px-4 file:py-1 file:mr-4 file:font-bold hover:file:bg-primary/90"
                            />
                            {uploading && <Loader2 className="w-5 h-5 animate-spin text-gold" />}
                          </div>
                          {field.value && (
                            <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-gold/20 shadow-sm">
                              <img src={field.value} alt="Preview" className="w-full h-full object-cover" />
                              <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold text-primary border border-gold/20 shadow-sm uppercase tracking-widest">Preview</div>
                            </div>
                          )}
                          <Input type="hidden" {...field} />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="pdf_url"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-bold">University Brochure (PDF)</FormLabel>
                      <FormControl>
                        <div className="space-y-3">
                          <div className="flex items-center gap-4">
                            <Input 
                              type="file" 
                              accept=".pdf" 
                              onChange={(e) => handleFileUpload(e, "pdf")} 
                              disabled={pdfUploading}
                              className="rounded-xl border-gold/10 cursor-pointer file:bg-gold file:text-primary file:border-none file:rounded-lg file:px-4 file:py-1 file:mr-4 file:font-bold hover:file:bg-gold/90"
                            />
                            {pdfUploading && <Loader2 className="w-5 h-5 animate-spin text-gold" />}
                          </div>
                          {field.value && (
                            <div className="flex items-center gap-2 p-3 bg-gold/10 rounded-xl border border-gold/20">
                              <ExternalLink className="w-4 h-4 text-gold" />
                              <span className="text-xs font-bold text-primary truncate flex-1">Brochure uploaded</span>
                              <Button asChild variant="link" className="h-auto p-0 text-gold text-[10px] font-bold uppercase">
                                <a href={field.value} target="_blank" rel="noreferrer">View PDF</a>
                              </Button>
                            </div>
                          )}
                          <Input type="hidden" {...field} />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="is_nmc_approved"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-2xl border border-gold/10 p-4 bg-gold/5">
                      <FormControl>
                        <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel className="font-bold">NMC / WHO Approved</FormLabel>
                        <p className="text-xs text-muted-foreground">Check this if the university is recognized by NMC.</p>
                      </div>
                    </FormItem>
                  )}
                />
                <DialogFooter className="pt-4">
                  <Button type="button" variant="outline" onClick={() => setOpen(false)} className="rounded-xl">Cancel</Button>
                  <Button type="submit" className="rounded-xl bg-gold text-primary font-bold shadow-gold px-8">Save University</Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="border-none shadow-sm rounded-3xl overflow-hidden">
        <CardHeader className="px-8 py-6 border-b border-gray-50 bg-white">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <CardTitle className="text-xl font-bold text-primary">University List</CardTitle>
            <div className="relative w-full md:max-w-xs">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search..." 
                className="pl-10 h-10 bg-gray-50 border-none rounded-xl focus-visible:ring-1 focus-visible:ring-gold"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50 text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
                  <th className="px-8 py-4">University</th>
                  <th className="px-8 py-4">Location</th>
                  <th className="px-8 py-4">Details</th>
                  <th className="px-8 py-4">Total Fee</th>
                  <th className="px-8 py-4">Brochure</th>
                  <th className="px-8 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {loading ? (
                  <tr>
                    <td colSpan={5} className="text-center py-20">
                      <Loader2 className="w-8 h-8 animate-spin mx-auto text-gold" />
                      <p className="text-sm text-muted-foreground mt-2">Loading universities...</p>
                    </td>
                  </tr>
                ) : filtered.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-20 text-muted-foreground">No universities found.</td>
                  </tr>
                ) : (
                  filtered.map((u) => (
                    <tr key={u.id} className="hover:bg-gray-50/50 transition-colors group">
                      <td className="px-8 py-4">
                        <div className="flex items-center gap-4">
                          <img src={u.image_url} alt={u.name} className="w-12 h-12 rounded-xl object-cover border border-gold/10" />
                          <div className="flex flex-col">
                            <span className="text-sm font-bold text-primary">{u.name}</span>
                            <span className="text-[10px] flex items-center gap-1 text-muted-foreground uppercase font-bold tracking-widest">
                              {u.is_nmc_approved && <ShieldCheck className="w-3 h-3 text-gold" />}
                              {u.is_nmc_approved ? "NMC Approved" : "Pending Approval"}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-4">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
                          <Globe className="w-4 h-4 text-gold" /> {u.country}
                        </div>
                      </td>
                      <td className="px-8 py-4">
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-2 text-xs font-semibold text-primary">
                            <Clock className="w-3.5 h-3.5 text-gold" /> {u.duration}
                          </div>
                          <div className="text-[10px] text-muted-foreground">{u.ranking}</div>
                        </div>
                      </td>
                      <td className="px-8 py-4">
                        <div className="flex items-center gap-2 text-sm font-bold text-primary">
                          <DollarSign className="w-4 h-4 text-gold" /> {u.fee}
                        </div>
                      </td>
                      <td className="px-8 py-4">
                        {u.pdf_url ? (
                          <Button asChild variant="outline" size="sm" className="h-8 rounded-lg border-gold/20 text-gold hover:bg-gold/5 text-[10px] font-bold uppercase">
                            <a href={u.pdf_url} target="_blank" rel="noreferrer">
                              <FileText className="w-3 h-3 mr-1.5" /> View PDF
                            </a>
                          </Button>
                        ) : (
                          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">No PDF</span>
                        )}
                      </td>
                      <td className="px-8 py-4 text-right">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button 
                            variant="outline" 
                            size="icon" 
                            className="w-9 h-9 rounded-xl border-gold/10 text-primary hover:bg-gold hover:text-white transition-all"
                            onClick={() => {
                              setEditingUni(u);
                              setOpen(true);
                            }}
                          >
                            <Edit2 className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="icon" 
                            className="w-9 h-9 rounded-xl border-red-100 text-red-500 hover:bg-red-500 hover:text-white transition-all"
                            onClick={() => deleteUni(u.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
