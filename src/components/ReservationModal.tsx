import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  CheckCircle,
  Calendar,
  Clock,
  Users,
  Mail,
  User,
  MessageSquare,
  MapPin,
  AlertCircle,
} from "lucide-react";
import { CAFE_INFO } from "../data/cafeData";

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormState {
  name: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  specialRequest: string;
}

const getTodayDateString = () => {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
};

const INITIAL_FORM_STATE: FormState = {
  name: "",
  email: "",
  date: getTodayDateString(),
  time: "18:00",
  guests: "2",
  specialRequest: "",
};

export const ReservationModal: React.FC<ReservationModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [formData, setFormData] = useState<FormState>(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<{
    id: string;
    data: FormState;
    timestamp: string;
  } | null>(null);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Guest name is required.";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Please enter a valid full name.";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!emailPattern.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.date) {
      newErrors.date = "Reservation date is required.";
    }

    if (!formData.time) {
      newErrors.time = "Reservation time is required.";
    }

    if (!formData.guests) {
      newErrors.guests = "Please select the number of guests.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }

    const bookingId = `BB-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmedBooking({
      id: bookingId,
      data: { ...formData },
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    });
    setIsSubmitted(true);
  };

  const handleModalClose = () => {
    if (isSubmitted) {
      // Clear form when closing after a successful submission
      setFormData(INITIAL_FORM_STATE);
      setErrors({});
      setIsSubmitted(false);
      setConfirmedBooking(null);
    }
    onClose();
  };

  const handleResetAndClose = () => {
    setFormData(INITIAL_FORM_STATE);
    setErrors({});
    setIsSubmitted(false);
    setConfirmedBooking(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          id="reservation-modal-backdrop"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#3D2B1F]/70 backdrop-blur-xs overflow-y-auto"
          onClick={handleModalClose}
        >
          <motion.div
            id="reservation-modal-container"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg bg-[#FDFCF8] border border-[#3D2B1F]/20 rounded-sm shadow-2xl p-5 sm:p-8 overflow-hidden my-auto max-h-[92vh] flex flex-col justify-between"
          >
            {/* Close Button */}
            <button
              id="close-reservation-modal"
              onClick={handleModalClose}
              className="absolute top-4 right-4 p-2 rounded-sm text-[#3D2B1F]/60 hover:text-[#3D2B1F] hover:bg-[#3D2B1F]/5 transition-colors cursor-pointer z-10"
              aria-label="Close reservation dialog"
            >
              <X className="w-5 h-5" />
            </button>

            {!isSubmitted ? (
              <div className="overflow-y-auto pr-1">
                {/* Header */}
                <div className="text-left space-y-1.5 mb-6">
                  <div className="flex items-center space-x-2">
                    <span className="w-6 h-[1.5px] bg-[#7C8363]" />
                    <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#7C8363]">
                      Table Reservation
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#3D2B1F]">
                    Reserve Your Table
                  </h3>
                  <p className="text-xs text-[#1F1F1F]/70 flex items-center gap-1.5 font-light">
                    <MapPin className="w-3.5 h-3.5 text-[#7C8363]" />
                    <span>
                      {CAFE_INFO.name} • {CAFE_INFO.location.area},{" "}
                      {CAFE_INFO.location.city}
                    </span>
                  </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {/* Guest Name */}
                  <div>
                    <label
                      htmlFor="res-name"
                      className="block text-[11px] uppercase tracking-wider font-bold text-[#3D2B1F] mb-1 flex items-center gap-1.5"
                    >
                      <User className="w-3.5 h-3.5 text-[#7C8363]" />
                      <span>
                        Guest Name <span className="text-red-700">*</span>
                      </span>
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      placeholder="e.g. Aryan Sharma"
                      value={formData.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      className={`w-full px-3.5 py-2.5 rounded-sm bg-[#F9F7F2] border text-sm text-[#1F1F1F] placeholder:text-[#1F1F1F]/40 focus:outline-none transition-all ${
                        errors.name
                          ? "border-red-600 focus:border-red-600 focus:ring-1 focus:ring-red-600"
                          : "border-[#3D2B1F]/15 focus:border-[#7C8363] focus:ring-1 focus:ring-[#7C8363]"
                      }`}
                    />
                    {errors.name && (
                      <p className="text-red-700 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="res-email"
                      className="block text-[11px] uppercase tracking-wider font-bold text-[#3D2B1F] mb-1 flex items-center gap-1.5"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#7C8363]" />
                      <span>
                        Email Address <span className="text-red-700">*</span>
                      </span>
                    </label>
                    <input
                      id="res-email"
                      type="email"
                      placeholder="e.g. aryan@example.com"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      className={`w-full px-3.5 py-2.5 rounded-sm bg-[#F9F7F2] border text-sm text-[#1F1F1F] placeholder:text-[#1F1F1F]/40 focus:outline-none transition-all ${
                        errors.email
                          ? "border-red-600 focus:border-red-600 focus:ring-1 focus:ring-red-600"
                          : "border-[#3D2B1F]/15 focus:border-[#7C8363] focus:ring-1 focus:ring-[#7C8363]"
                      }`}
                    />
                    {errors.email && (
                      <p className="text-red-700 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  {/* Date, Time, Guests in responsive grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {/* Date */}
                    <div>
                      <label
                        htmlFor="res-date"
                        className="block text-[11px] uppercase tracking-wider font-bold text-[#3D2B1F] mb-1 flex items-center gap-1.5"
                      >
                        <Calendar className="w-3.5 h-3.5 text-[#7C8363]" />
                        <span>
                          Date <span className="text-red-700">*</span>
                        </span>
                      </label>
                      <input
                        id="res-date"
                        type="date"
                        min={getTodayDateString()}
                        value={formData.date}
                        onChange={(e) => handleChange("date", e.target.value)}
                        className={`w-full px-3 py-2.5 rounded-sm bg-[#F9F7F2] border text-xs sm:text-sm text-[#1F1F1F] focus:outline-none transition-all ${
                          errors.date
                            ? "border-red-600 focus:border-red-600"
                            : "border-[#3D2B1F]/15 focus:border-[#7C8363] focus:ring-1 focus:ring-[#7C8363]"
                        }`}
                      />
                      {errors.date && (
                        <p className="text-red-700 text-xs mt-1">
                          {errors.date}
                        </p>
                      )}
                    </div>

                    {/* Time */}
                    <div>
                      <label
                        htmlFor="res-time"
                        className="block text-[11px] uppercase tracking-wider font-bold text-[#3D2B1F] mb-1 flex items-center gap-1.5"
                      >
                        <Clock className="w-3.5 h-3.5 text-[#7C8363]" />
                        <span>
                          Time <span className="text-red-700">*</span>
                        </span>
                      </label>
                      <select
                        id="res-time"
                        value={formData.time}
                        onChange={(e) => handleChange("time", e.target.value)}
                        className={`w-full px-3 py-2.5 rounded-sm bg-[#F9F7F2] border text-xs sm:text-sm text-[#1F1F1F] focus:outline-none transition-all ${
                          errors.time
                            ? "border-red-600 focus:border-red-600"
                            : "border-[#3D2B1F]/15 focus:border-[#7C8363] focus:ring-1 focus:ring-[#7C8363]"
                        }`}
                      >
                        <option value="08:30">08:30 AM (Breakfast)</option>
                        <option value="10:00">10:00 AM (Morning Brew)</option>
                        <option value="12:30">12:30 PM (Lunch)</option>
                        <option value="14:30">02:30 PM (Afternoon)</option>
                        <option value="17:00">
                          05:00 PM (Coffee & Pastry)
                        </option>
                        <option value="18:00">06:00 PM (Evening)</option>
                        <option value="19:30">
                          07:30 PM (Dinner & Dessert)
                        </option>
                        <option value="21:00">09:00 PM (Late Coffee)</option>
                      </select>
                      {errors.time && (
                        <p className="text-red-700 text-xs mt-1">
                          {errors.time}
                        </p>
                      )}
                    </div>

                    {/* Guests */}
                    <div>
                      <label
                        htmlFor="res-guests"
                        className="block text-[11px] uppercase tracking-wider font-bold text-[#3D2B1F] mb-1 flex items-center gap-1.5"
                      >
                        <Users className="w-3.5 h-3.5 text-[#7C8363]" />
                        <span>
                          Guests <span className="text-red-700">*</span>
                        </span>
                      </label>
                      <select
                        id="res-guests"
                        value={formData.guests}
                        onChange={(e) => handleChange("guests", e.target.value)}
                        className={`w-full px-3 py-2.5 rounded-sm bg-[#F9F7F2] border text-xs sm:text-sm text-[#1F1F1F] focus:outline-none transition-all ${
                          errors.guests
                            ? "border-red-600 focus:border-red-600"
                            : "border-[#3D2B1F]/15 focus:border-[#7C8363] focus:ring-1 focus:ring-[#7C8363]"
                        }`}
                      >
                        <option value="1">1 Guest (Solo / Work)</option>
                        <option value="2">2 Guests</option>
                        <option value="3">3 Guests</option>
                        <option value="4">4 Guests</option>
                        <option value="5">5 Guests</option>
                        <option value="6">6 Guests</option>
                        <option value="8+">8+ Guests (Group)</option>
                      </select>
                      {errors.guests && (
                        <p className="text-red-700 text-xs mt-1">
                          {errors.guests}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Special Request (Optional) */}
                  <div>
                    <label
                      htmlFor="res-special-request"
                      className="block text-[11px] uppercase tracking-wider font-bold text-[#3D2B1F] mb-1 flex items-center justify-between"
                    >
                      <span className="flex items-center gap-1.5">
                        <MessageSquare className="w-3.5 h-3.5 text-[#7C8363]" />
                        <span>Special Requests</span>
                      </span>
                      <span className="text-[10px] text-[#1F1F1F]/50 font-normal lowercase">
                        optional
                      </span>
                    </label>
                    <textarea
                      id="res-special-request"
                      rows={2}
                      placeholder="e.g. Quiet corner table with power outlet, celebration, dairy-free milk preference"
                      value={formData.specialRequest}
                      onChange={(e) =>
                        handleChange("specialRequest", e.target.value)
                      }
                      className="w-full px-3.5 py-2.5 rounded-sm bg-[#F9F7F2] border border-[#3D2B1F]/15 text-xs sm:text-sm text-[#1F1F1F] placeholder:text-[#1F1F1F]/40 focus:outline-none focus:border-[#7C8363] focus:ring-1 focus:ring-[#7C8363] transition-all resize-none"
                    />
                  </div>

                  {/* Submit CTA Button */}
                  <div className="pt-2">
                    <button
                      id="submit-reservation-btn"
                      type="submit"
                      className="w-full py-3.5 rounded-sm bg-[#3D2B1F] hover:bg-[#1F1F1F] text-[#FDFCF8] font-bold text-xs uppercase tracking-widest transition-all duration-200 shadow-md active:scale-[0.99] cursor-pointer"
                    >
                      Confirm Reservation
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              /* Success Confirmation State */
              <div className="text-center py-4 space-y-5 overflow-y-auto">
                <div className="w-14 h-14 rounded-full bg-[#7C8363]/15 text-[#7C8363] mx-auto flex items-center justify-center border-2 border-[#7C8363]">
                  <CheckCircle className="w-8 h-8" />
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#7C8363]">
                    Reservation Confirmed
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#3D2B1F]">
                    Table Reserved!
                  </h3>
                  <p className="text-xs sm:text-sm text-[#1F1F1F]/70 max-w-sm mx-auto font-light leading-relaxed">
                    Thank you,{" "}
                    <span className="font-semibold text-[#3D2B1F]">
                      {confirmedBooking?.data.name}
                    </span>
                    . We look forward to welcoming you to Brew & Bean Café.
                  </p>
                </div>

                {/* Booking Summary Box */}
                <div className="p-4 sm:p-5 rounded-sm bg-[#F9F7F2] border border-[#3D2B1F]/15 text-left text-xs space-y-2.5 max-w-md mx-auto">
                  <div className="flex justify-between items-center pb-2 border-b border-[#3D2B1F]/10">
                    <span className="uppercase tracking-wider text-[10px] font-bold text-[#7C8363]">
                      Booking ID:
                    </span>
                    <span className="font-mono font-bold text-[#3D2B1F] bg-[#3D2B1F]/5 px-2 py-0.5 rounded-xs">
                      {confirmedBooking?.id}
                    </span>
                  </div>

                  <div className="flex justify-between text-[#1F1F1F]/80">
                    <span className="uppercase tracking-wider text-[10px] font-bold text-[#1F1F1F]/60">
                      Guest:
                    </span>
                    <span className="font-semibold text-[#3D2B1F]">
                      {confirmedBooking?.data.name}
                    </span>
                  </div>

                  <div className="flex justify-between text-[#1F1F1F]/80">
                    <span className="uppercase tracking-wider text-[10px] font-bold text-[#1F1F1F]/60">
                      Email:
                    </span>
                    <span className="font-medium text-[#3D2B1F]">
                      {confirmedBooking?.data.email}
                    </span>
                  </div>

                  <div className="flex justify-between text-[#1F1F1F]/80">
                    <span className="uppercase tracking-wider text-[10px] font-bold text-[#1F1F1F]/60">
                      Date & Time:
                    </span>
                    <span className="font-semibold text-[#3D2B1F]">
                      {confirmedBooking?.data.date} at{" "}
                      {confirmedBooking?.data.time}
                    </span>
                  </div>

                  <div className="flex justify-between text-[#1F1F1F]/80">
                    <span className="uppercase tracking-wider text-[10px] font-bold text-[#1F1F1F]/60">
                      Party Size:
                    </span>
                    <span className="font-semibold text-[#3D2B1F]">
                      {confirmedBooking?.data.guests} Guest(s)
                    </span>
                  </div>

                  {confirmedBooking?.data.specialRequest && (
                    <div className="flex justify-between text-[#1F1F1F]/80 pt-1 border-t border-[#3D2B1F]/5">
                      <span className="uppercase tracking-wider text-[10px] font-bold text-[#1F1F1F]/60">
                        Special Request:
                      </span>
                      <span className="italic text-[#3D2B1F] text-right max-w-[200px] truncate">
                        "{confirmedBooking?.data.specialRequest}"
                      </span>
                    </div>
                  )}

                  <div className="flex justify-between text-[#1F1F1F]/80 pt-2 border-t border-[#3D2B1F]/10">
                    <span className="uppercase tracking-wider text-[10px] font-bold text-[#1F1F1F]/60">
                      Location:
                    </span>
                    <span className="font-semibold text-[#3D2B1F]">
                      {CAFE_INFO.location.area}, {CAFE_INFO.location.city}
                    </span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    id="done-reservation-btn"
                    onClick={handleResetAndClose}
                    className="px-8 py-3 rounded-full bg-[#3D2B1F] text-[#FDFCF8] text-xs font-bold uppercase tracking-widest hover:bg-[#1F1F1F] active:scale-[0.98] transition-all cursor-pointer shadow-md"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
