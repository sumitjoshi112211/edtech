import { useState } from "react";

export default function AwsCallbackSection() {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending...");

    const formData = new FormData(event.target);
    formData.append("access_key", "da091ed8-42eb-4541-ade0-28e5cf1c5168");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully ✅");
      event.target.reset();
    } else {
      setResult("Something went wrong ❌");
    }
  };

  return (
    <section className="bg-gray-50 py-24">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-start">

        {/* LEFT SIDE CONTENT */}
        <div>
          <h2 className="text-5xl font-extrabold leading-tight text-gray-900">
            Explore our{" "}
            <span className="text-blue-600">
              AWS Cloud Training and
            </span>{" "}
            Certification Courses
          </h2>

          <p className="mt-8 text-gray-600 text-lg leading-relaxed">
            All our AWS training and certification programs are designed to
            match the learning goals of professionals at every level. Whether
            you're just starting with the AWS Cloud Practitioner Essentials
            course or aiming to master advanced cloud solutions, we offer the
            right AWS course for you.
          </p>

          <p className="mt-4 text-gray-600 text-lg leading-relaxed">
            Our AWS training helps you gain practical, hands-on experience with
            real-world cloud projects. Upskill, get certified, and accelerate
            your cloud career with industry-recognized AWS certifications.
          </p>
        </div>

        {/* RIGHT SIDE FORM CARD */}
        <div className="bg-white shadow-2xl rounded-md overflow-hidden w-full max-w-md ml-auto">

          {/* Form Header */}
          <div className="bg-gradient-to-r from-blue-800 to-blue-600 text-white text-center py-4 font-semibold text-lg">
            Request a Callback
          </div>

          <form onSubmit={onSubmit} className="p-8 space-y-6">

            <InputField name="name" placeholder="Name*" />
            <InputField name="email" type="email" placeholder="Email*" />
            <InputField name="phone" type="tel" placeholder="Contact Number*" />

            {/* Checkbox */}
            <div className="flex items-start gap-2 text-sm text-gray-600">
              <input type="checkbox" required className="mt-1" />
              <p>
                By checking, I agree to be contacted through SMS, WhatsApp &
                other communication channels.
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-full font-semibold transition duration-300"
            >
              Submit
            </button>

            {result && (
              <p className="text-center text-sm mt-2 text-gray-700">
                {result}
              </p>
            )}
          </form>
        </div>

      </div>
    </section>
  );
}

/* Input Component */
function InputField({ name, placeholder, type = "text" }) {
  return (
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      required
      className="w-full border-b border-gray-300 focus:border-blue-600 outline-none py-3 px-2 text-gray-700 transition-all duration-300"
    />
  );
}
