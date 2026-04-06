function showCareer() {
  const career = document.getElementById("careerSelect").value;
  const result = document.getElementById("result");

  if (career === "web") {
    result.innerHTML = `
      <h3>Web Development</h3>
      <p><strong>Required Skills:</strong> HTML, CSS, JavaScript</p>
      <p><strong>Recommended Courses:</strong> Frontend Development, Responsive Design</p>
      <p><strong>Internship Platforms:</strong> Internshala, LinkedIn, Unstop</p>
      <p><strong>Career Role:</strong> Frontend Developer / Web Designer</p>
    `;
  } 
  else if (career === "data") {
    result.innerHTML = `
      <h3>Data Analytics</h3>
      <p><strong>Required Skills:</strong> Excel, Python, SQL</p>
      <p><strong>Recommended Courses:</strong> Data Visualization, Statistics</p>
      <p><strong>Internship Platforms:</strong> Internshala, LinkedIn, Unstop</p>
      <p><strong>Career Role:</strong> Data Analyst</p>
    `;
  } 
  else if (career === "cyber") {
    result.innerHTML = `
      <h3>Cybersecurity</h3>
      <p><strong>Required Skills:</strong> Networking, Linux, Security Basics</p>
      <p><strong>Recommended Courses:</strong> Ethical Hacking, Network Security</p>
      <p><strong>Internship Platforms:</strong> Internshala, LinkedIn, Unstop</p>
      <p><strong>Career Role:</strong> Security Analyst</p>
    `;
  } 
  else if (career === "resume") {
    result.innerHTML = `
      <h3>Resume Building</h3>
      <p><strong>Required Sections:</strong> Education, Skills, Projects, Contact</p>
      <p><strong>Recommended Tools:</strong> Canva, Word, Google Docs</p>
      <p><strong>Important Tip:</strong> Keep resume simple and one page</p>
      <p><strong>For Freshers:</strong> Highlight projects and certifications</p>
    `;
  } 
  else {
    result.innerHTML = "Please select a career.";
  }
}