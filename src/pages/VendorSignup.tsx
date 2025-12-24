import { useState, useEffect, ChangeEvent } from "react";
import axios from "axios";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

type Category = {
  id: number;
  name: string;
};

export default function VendorSignup() {
  const navigate = useNavigate();

  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<number[]>([]);
  const [vendorName, setVendorName] = useState("");
  const [email, setEmail] = useState("");
  const [gstNumber, setGstNumber] = useState("");
  const [addresses, setAddresses] = useState([""]);
  const [website, setWebsite] = useState("");
  const [marketingFile, setMarketingFile] = useState<File | null>(null);
  const [discountType, setDiscountType] = useState("");
  const [discountDuration, setDiscountDuration] = useState<number | "">("");
  const [bogoOffer, setBogoOffer] = useState(false);
  const [categorySearch, setCategorySearch] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await axios.get<Category[]>(
        "https://freshwayz.dexpertsystems.com/categories/get-categories"
      );
      setCategories(res.data);
    } catch (err) {
      toast.error("Failed to load categories");
    }
  };

  const handleCategoryChange = (id: number) => {
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const addAddress = () => setAddresses([...addresses, ""]);
  const removeAddress = (index: number) =>
    setAddresses(addresses.filter((_, i) => i !== index));

  const handleAddressChange = (index: number, value: string) => {
    const updated = [...addresses];
    updated[index] = value;
    setAddresses(updated);
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setMarketingFile(e.target.files[0]);
    }
  };

  const validateGst = (gst: string) => {
    const regex =
      /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
    return regex.test(gst);
  };

  const handleSubmit = async () => {
    if (!vendorName || !email || !gstNumber || selectedCategories.length === 0) {
      toast.error("Please fill all required fields");
      return;
    }

    if (!validateGst(gstNumber)) {
      toast.error("Invalid GST number");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("name", vendorName);
    formData.append("email", email);
    formData.append("gstNumber", gstNumber);
    formData.append("categories", JSON.stringify(selectedCategories));
    formData.append("addresses", JSON.stringify(addresses));
    formData.append("website", website);
    formData.append("discountType", discountType);
    formData.append("discountDuration", discountDuration.toString());
    formData.append("bogoOffer", bogoOffer.toString());
    if (marketingFile) formData.append("marketingFile", marketingFile);

    try {
      await axios.post(
        "https://freshwayz.dexpertsystems.com/vendors/signup",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      toast.success("Signup successful! Please login.");

      // 👉 Redirect to login page
      setTimeout(() => navigate("/login"), 1000);
    } catch (err) {
      toast.error("Failed to register vendor");
    } finally {
      setLoading(false);
    }
  };

  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(categorySearch.toLowerCase())
  );

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 p-6">
      <div className="w-full max-w-3xl bg-white border rounded-lg shadow p-8">
        <h2 className="text-2xl font-bold text-center mb-6">
          Vendor Signup
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* LEFT */}
          <div className="space-y-4">
            <div>
              <Label>Vendor Name</Label>
              <Input value={vendorName} onChange={(e) => setVendorName(e.target.value)} />
            </div>

            <div>
              <Label>Email</Label>
              <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>

            <div>
              <Label>GST Number</Label>
              <Input value={gstNumber} onChange={(e) => setGstNumber(e.target.value)} />
            </div>

            <div>
              <Label>Website (Optional)</Label>
              <Input value={website} onChange={(e) => setWebsite(e.target.value)} />
            </div>

            <div>
              <Label>Marketing Content</Label>
              <Input type="file" onChange={handleFileUpload} />
            </div>

            <div className="flex gap-4">
              <div className="flex-1">
                <Label>Discount Type</Label>
                <select
                  className="border rounded w-full p-2"
                  value={discountType}
                  onChange={(e) => setDiscountType(e.target.value)}
                >
                  <option value="">Select</option>
                  <option value="percentage">Percentage</option>
                  <option value="flat">Flat</option>
                </select>
              </div>

              <div className="flex-1">
                <Label>Duration (Days)</Label>
                <Input
                  type="number"
                  value={discountDuration}
                  onChange={(e) => setDiscountDuration(Number(e.target.value))}
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Switch checked={bogoOffer} onCheckedChange={setBogoOffer} />
              <span className="text-sm">Enable BOGO Offer</span>
            </div>
          </div>

          {/* RIGHT */}
          <div className="space-y-4">
            <div>
              <Label>Categories</Label>
              <Input
                placeholder="Search categories..."
                value={categorySearch}
                onChange={(e) => setCategorySearch(e.target.value)}
              />
              <div className="border rounded p-2 mt-2 max-h-40 overflow-y-auto flex flex-wrap gap-2">
                {filteredCategories.map((cat) => (
                  <label key={cat.id} className="flex items-center gap-2 border px-2 py-1 rounded text-sm">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(cat.id)}
                      onChange={() => handleCategoryChange(cat.id)}
                    />
                    {cat.name}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <Label>Addresses</Label>
              {addresses.map((addr, i) => (
                <div key={i} className="flex gap-2 mb-2">
                  <Input
                    value={addr}
                    onChange={(e) => handleAddressChange(i, e.target.value)}
                    placeholder={`Address ${i + 1}`}
                  />
                  {addresses.length > 1 && (
                    <Button variant="outline" onClick={() => removeAddress(i)}>
                      Remove
                    </Button>
                  )}
                </div>
              ))}
              <Button variant="outline" onClick={addAddress}>
                Add Address
              </Button>
            </div>
          </div>
        </div>

        <Button className="w-full mt-8" onClick={handleSubmit} disabled={loading}>
          {loading ? "Submitting..." : "Signup"}
        </Button>
      </div>
    </div>
  );
}
