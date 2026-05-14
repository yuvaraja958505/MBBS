import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { 
  MessageSquare, 
  Trash2, 
  Search, 
  Filter,
  MoreVertical,
  CheckCircle2,
  Clock,
  Mail,
  Phone,
  User,
  GraduationCap
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/admin/inquiries")({
  component: InquiriesPage,
});

interface Inquiry {
  id: number;
  name: string;
  phone: string;
  email: string;
  course: string;
  status: 'pending' | 'contacted' | 'resolved';
  created_at: string;
}

function InquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  
  // Reply Modal State
  const [isReplyOpen, setIsReplyOpen] = useState(false);
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [replyMessage, setReplyMessage] = useState("");
  const [sendingReply, setSendingReply] = useState(false);

  const fetchInquiries = async () => {
    setLoading(true);
    try {
      const response = await fetch("/admin/inquiry_handler.php");
      const result = await response.json();
      if (result.success) {
        setInquiries(result.data);
      } else {
        toast.error("Failed to fetch inquiries");
      }
    } catch (error) {
      toast.error("Error connecting to server");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const updateStatus = async (id: number, status: string) => {
    try {
      const response = await fetch("/admin/inquiry_handler.php", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      const result = await response.json();
      if (result.success) {
        toast.success(result.message);
        fetchInquiries();
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  const deleteInquiry = async (id: number) => {
    if (!confirm("Are you sure you want to delete this inquiry?")) return;
    try {
      const response = await fetch("/admin/inquiry_handler.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, action: "delete" }),
      });
      const result = await response.json();
      if (result.success) {
        toast.success(result.message);
        fetchInquiries();
      } else {
        toast.error(result.message);
      }
    } catch (error: any) {
      toast.error(`Failed to delete inquiry: ${error.message || "Unknown error"}`);
    }
  };

  const handleReply = (inquiry: Inquiry) => {
    setSelectedInquiry(inquiry);
    setReplyMessage(`Dear ${inquiry.name},\n\nThank you for reaching out regarding ${inquiry.course}. We have received your inquiry and our counselor will call you shortly.\n\nBest regards,\nMBBS Admission Expert Team`);
    setIsReplyOpen(true);
  };

  const sendReply = async () => {
    if (!selectedInquiry || !replyMessage.trim()) return;
    
    setSendingReply(true);
    try {
      const response = await fetch("/admin/send_reply.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiry_id: selectedInquiry.id,
          to: selectedInquiry.email,
          subject: `Re: Inquiry for ${selectedInquiry.course}`,
          message: replyMessage
        }),
      });
      const result = await response.json();
      if (result.success) {
        toast.success("Reply sent successfully via SMTP!");
        setIsReplyOpen(false);
        setReplyMessage("");
        // Update status to 'contacted' automatically
        updateStatus(selectedInquiry.id, 'contacted');
      } else {
        toast.error(result.message || "Failed to send email. Check SMTP settings.");
      }
    } catch (error) {
      toast.error("Error sending email. Backend might not be configured.");
    } finally {
      setSendingReply(false);
    }
  };

  const filteredInquiries = inquiries.filter(inq => 
    inq.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    inq.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    inq.phone.includes(searchTerm) ||
    inq.course.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-primary tracking-tight">Student Inquiries</h1>
          <p className="text-muted-foreground mt-1 text-sm font-medium">Manage and track student leads from the contact form.</p>
        </div>
        <Button variant="outline" onClick={fetchInquiries} className="rounded-xl border-gold/20 hover:bg-gold/5 font-semibold gap-2">
          <Clock className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh List
        </Button>
      </div>

      <Card className="border-none shadow-sm rounded-2xl overflow-hidden">
        <CardHeader className="px-6 py-6 border-b border-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search leads by name, email, phone..." 
              className="pl-10 h-10 bg-gray-50 border-none focus-visible:ring-1 focus-visible:ring-gold"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="rounded-lg gap-2 text-sm">
              <Filter className="w-4 h-4" />
              Filter
            </Button>
            <Badge variant="outline" className="bg-primary/5 text-primary border-primary/10 h-8 px-3">
              {filteredInquiries.length} Inquiries
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50 text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
                  <th className="px-6 py-4">Student Details</th>
                  <th className="px-6 py-4">Interest</th>
                  <th className="px-6 py-4">Date Submitted</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {loading ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-muted-foreground">
                      <div className="flex flex-col items-center gap-2">
                        <div className="w-8 h-8 border-4 border-gold border-t-transparent rounded-full animate-spin" />
                        <span className="text-sm font-semibold">Loading inquiries...</span>
                      </div>
                    </td>
                  </tr>
                ) : filteredInquiries.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-muted-foreground">
                      <div className="flex flex-col items-center gap-2">
                        <MessageSquare className="w-12 h-12 text-gray-200" />
                        <span className="text-sm font-semibold">No inquiries found</span>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredInquiries.map((inquiry) => (
                    <tr key={inquiry.id} className="hover:bg-gray-50/50 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center text-xs font-bold text-primary border border-gold/10 group-hover:scale-110 transition-transform">
                            {inquiry.name.charAt(0)}
                          </div>
                          <div className="flex flex-col">
                            <span className="text-sm font-bold text-primary">{inquiry.name}</span>
                            <div className="flex items-center gap-3 mt-1">
                              <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                                <Mail className="w-3 h-3 text-gold" /> {inquiry.email}
                              </span>
                              <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                                <Phone className="w-3 h-3 text-gold" /> {inquiry.phone}
                              </span>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <GraduationCap className="w-4 h-4 text-gold" />
                          <span className="text-sm font-semibold text-primary">{inquiry.course}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="text-sm text-muted-foreground flex items-center gap-1.5">
                            <Clock className="w-3 h-3" />
                            {new Date(inquiry.created_at).toLocaleDateString()}
                          </span>
                          <span className="text-[10px] text-muted-foreground/60 ml-4.5">
                            {new Date(inquiry.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <Badge className={`
                          text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-tighter border-none
                          ${inquiry.status === "pending" ? "bg-blue-50 text-blue-600" : 
                            inquiry.status === "contacted" ? "bg-orange-50 text-orange-600" : 
                            "bg-green-50 text-green-600"}
                        `}>
                          {inquiry.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-48 rounded-xl border-gold/10 shadow-elegant">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => handleReply(inquiry)} className="gap-2 text-primary font-semibold">
                              <Mail className="w-4 h-4 text-gold" /> Reply via Email
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuLabel>Change Status</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => updateStatus(inquiry.id, 'pending')} className="gap-2">
                              <Clock className="w-4 h-4 text-blue-500" /> Pending
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => updateStatus(inquiry.id, 'contacted')} className="gap-2">
                              <Phone className="w-4 h-4 text-orange-500" /> Contacted
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => updateStatus(inquiry.id, 'resolved')} className="gap-2">
                              <CheckCircle2 className="w-4 h-4 text-green-500" /> Resolved
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem 
                              onClick={() => deleteInquiry(inquiry.id)}
                              className="text-red-500 hover:text-red-600 hover:bg-red-50 gap-2"
                            >
                              <Trash2 className="w-4 h-4" /> Delete Inquiry
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Reply Modal */}
      <Dialog open={isReplyOpen} onOpenChange={setIsReplyOpen}>
        <DialogContent className="sm:max-w-[500px] rounded-3xl border-gold/20 shadow-elegant">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-primary flex items-center gap-2">
              <Mail className="w-6 h-6 text-gold" />
              Reply to {selectedInquiry?.name}
            </DialogTitle>
            <DialogDescription>
              Sending email to <strong>{selectedInquiry?.email}</strong>
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea 
                id="message" 
                placeholder="Type your message here..." 
                className="min-h-[200px] rounded-xl border-gold/10 focus-visible:ring-gold"
                value={replyMessage}
                onChange={(e) => setReplyMessage(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="ghost" onClick={() => setIsReplyOpen(false)} className="rounded-xl">Cancel</Button>
            <Button 
              variant="gold" 
              onClick={sendReply} 
              disabled={sendingReply}
              className="rounded-xl px-8 shadow-gold"
            >
              {sendingReply ? "Sending..." : "Send Reply"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
