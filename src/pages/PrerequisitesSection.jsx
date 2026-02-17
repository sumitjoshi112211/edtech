import React from "react";

const PrerequisitesSection = () => {
  return (
    <section style={{ padding: "40px 16px", backgroundColor: "#f5f5f5" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "24px", fontWeight: "600", marginBottom: "16px" }}>
          Prerequisites of Architecting on AWS Training
        </h2>

        <p style={{ fontSize: "16px", marginBottom: "16px" }}>
          We advise attendees of this course to possess the following prerequisites:
        </p>

        <ul style={{ fontSize: "16px", lineHeight: "1.8" }}>
          <li>• Taken the AWS Cloud Practitioner Essentials classroom or digital training</li>
          <li>• Working knowledge of distributed systems and multi-tier architectures</li>
          <li>• Familiarity with general networking and cloud computing concepts</li>
        </ul>
      </div>
    </section>
  );
};

export default PrerequisitesSection;
