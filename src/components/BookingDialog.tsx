import { useState, useEffect } from "react";
import { useForm } from "react-hook-form@7.55.0";
import { toast } from "sonner@2.0.3";
import { Calendar, CheckCircle2, Loader2, Building2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";

interface BookingDialogProps {
  children: React.ReactNode;
  defaultService?: string;
  isInstitutional?: boolean;
}

export function BookingDialog({ children, defaultService = "career-consultation", isInstitutional = false }: BookingDialogProps) {
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm();

  // Reset form when dialog opens/closes or mode changes
  useEffect(() => {
    if (open) {
        setValue("service", defaultService);
    }
  }, [open, defaultService, setValue]);

  // Simulate API call
  const onSubmit = async (data: any) => {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setOpen(false);
    reset();
    toast.success(isInstitutional ? "Proposal Request Sent!" : "Booking Request Received!", {
      description: isInstitutional 
        ? "We'll review your requirements and get back to you shortly."
        : "We'll be in touch shortly to schedule your session.",
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-500" />,
    });
  };

  const focusRingClass = "focus-visible:ring-blue-500 transition-shadow duration-200";
  const errorClass = "border-red-500 focus-visible:ring-red-500";

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] rounded-2xl p-0 overflow-hidden gap-0 max-h-[90vh] flex flex-col">
        <div className="bg-slate-50 p-6 border-b border-slate-100 flex-shrink-0">
          <DialogHeader>
            <DialogTitle className="text-xl sm:text-2xl font-[Poppins] text-slate-900">
                {isInstitutional ? "Partner With Us" : "Book Your Session"}
            </DialogTitle>
            <DialogDescription className="text-slate-500 mt-1.5">
              {isInstitutional 
                ? "Tell us about your institution's needs. We'll build a custom plan for you."
                : "Take the first step towards your goals. Fill out the form below to get started."
              }
            </DialogDescription>
          </DialogHeader>
        </div>
        
        <div className="overflow-y-auto flex-1">
            <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
            
            {/* Common Fields: Name */}
            <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input 
                    id="name" 
                    placeholder="Jane Doe" 
                    {...register("name", { required: true })}
                    className={errors.name ? errorClass : focusRingClass}
                />
            </div>

            {/* Institutional Specific Fields */}
            {isInstitutional && (
                <>
                     <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="designation">Designation</Label>
                            <Input 
                                id="designation" 
                                placeholder="Principal" 
                                {...register("designation", { required: true })} 
                                className={errors.designation ? errorClass : focusRingClass}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="department">Department</Label>
                            <Input 
                                id="department" 
                                placeholder="Administration" 
                                {...register("department")} 
                                className={focusRingClass}
                            />
                        </div>
                    </div>
                </>
            )}

            {/* Individual Specific Fields */}
            {!isInstitutional && (
                <>
                    <div className="grid grid-cols-2 gap-4">
                         <div className="space-y-2">
                            <Label htmlFor="gender">Gender</Label>
                             <Select onValueChange={(val) => setValue("gender", val)}>
                                <SelectTrigger className={focusRingClass}>
                                    <SelectValue placeholder="Select" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="male">Male</SelectItem>
                                    <SelectItem value="female">Female</SelectItem>
                                    <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                             </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="profession">Profession</Label>
                            <Input 
                                id="profession" 
                                placeholder="Student / Professional" 
                                {...register("profession")} 
                                className={focusRingClass}
                            />
                        </div>
                    </div>
                </>
            )}

            {/* Common: Institute/Org */}
             <div className="space-y-2">
                <Label htmlFor="institute">{isInstitutional ? "Institute Name" : "Institute / Organization"}</Label>
                <Input 
                    id="institute" 
                    placeholder={isInstitutional ? "Lincoln High School" : "University / Company Name"} 
                    {...register("institute", { required: true })}
                    className={errors.institute ? errorClass : focusRingClass}
                />
            </div>

            {/* Common: Contact Info */}
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="contactNumber">Contact Number</Label>
                    <Input 
                        id="contactNumber" 
                        type="tel"
                        placeholder="+91 9876543210" 
                        {...register("contactNumber", { required: true })}
                        className={errors.contactNumber ? errorClass : focusRingClass}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="email">Email {isInstitutional && "(Official)"}</Label>
                    <Input 
                        id="email" 
                        type="email" 
                        placeholder={isInstitutional ? "principal@school.edu" : "jane@example.com"} 
                        {...register("email", { required: true, pattern: /^\S+@\S+$/i })}
                        className={errors.email ? errorClass : focusRingClass}
                    />
                </div>
            </div>

            {/* Common: Address */}
             <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Input 
                    id="address" 
                    placeholder="Street Address" 
                    {...register("address")} 
                    className={focusRingClass}
                />
            </div>

             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="city">City</Label>
                    <Input 
                        id="city" 
                        placeholder="Mumbai" 
                        {...register("city")} 
                        className={focusRingClass}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="state">State</Label>
                    <Input 
                        id="state" 
                        placeholder="Maharashtra" 
                        {...register("state")} 
                        className={focusRingClass}
                    />
                </div>
            </div>

            {/* Service Selection */}
            <div className="space-y-2">
                <Label htmlFor="service">{isInstitutional ? "Area of Interest" : "Service Interest"}</Label>
                <Select 
                defaultValue={defaultService} 
                onValueChange={(val) => setValue("service", val)}
                >
                <SelectTrigger className={`cursor-pointer ${focusRingClass}`}>
                    <SelectValue placeholder="Select an option" />
                </SelectTrigger>
                <SelectContent>
                    {isInstitutional ? (
                        <>
                            <SelectItem value="inst-comprehensive">Comprehensive Package (Recommended)</SelectItem>
                            <SelectItem value="inst-career">Career Counselling Module</SelectItem>
                            <SelectItem value="inst-wellness">Mental Well-being Module</SelectItem>
                            <SelectItem value="inst-personality">Attitude & Personality Module</SelectItem>
                            <SelectItem value="inst-digital">Digital Wellness Module</SelectItem>
                            <SelectItem value="inst-sexed">Sex Education Module</SelectItem>
                            <SelectItem value="other">Other Inquiry</SelectItem>
                        </>
                    ) : (
                        <>
                            <SelectItem value="career-consultation">Career Counselling & Guidance (Full)</SelectItem>
                            <SelectItem value="career-choice">Career choice & Industry jobs</SelectItem>
                            <SelectItem value="abroad-masters">Shortlisting Abroad Masters/PhD</SelectItem>
                            <SelectItem value="abroad-app">PG/PhD abroad application guidance</SelectItem>
                            <SelectItem value="post-doc">Post Doc Application</SelectItem>
                            <SelectItem value="cv-prep">CV/Resume prep</SelectItem>
                            <SelectItem value="research-proposal">Research Proposal editing</SelectItem>
                            <SelectItem value="lor-sop">LOR/SOP editing & preparation</SelectItem>
                            <SelectItem value="mental-wellness">Mental Well-being (Full)</SelectItem>
                            <SelectItem value="mindfulness">Mindfulness techniques</SelectItem>
                            <SelectItem value="journaling">Journaling practices</SelectItem>
                            <SelectItem value="resilience">Resilience coaching</SelectItem>
                            <SelectItem value="stress">Stress management</SelectItem>
                            <SelectItem value="other">Other Inquiry</SelectItem>
                        </>
                    )}
                </SelectContent>
                </Select>
            </div>

            {/* Concern / Message */}
            <div className="space-y-2">
                <Label htmlFor="message">{isInstitutional ? "Requirements / Questions" : "Concern"}</Label>
                <Textarea 
                id="message" 
                placeholder={isInstitutional ? "E.g., We are looking for a program for 200 11th-grade students..." : "Briefly tell us your concern..."} 
                className={`resize-none h-24 ${focusRingClass}`}
                {...register("message")}
                />
            </div>

            <div className="pt-4">
                <Button type="submit" className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl" disabled={isSubmitting}>
                {isSubmitting ? (
                    <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                    </>
                ) : (
                    <>
                    {isInstitutional ? "Request Proposal" : "Confirm Booking"} 
                    {isInstitutional ? <Building2 className="ml-2 w-4 h-4" /> : <Calendar className="ml-2 w-4 h-4" />}
                    </>
                )}
                </Button>
            </div>
            </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
