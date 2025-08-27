import React from "react";
import "./education.css"
const Education = () => {
  return (
    <div className="edu">
      <h1>EDUCATION</h1>
      <h2>Samriddhi College| Bhaktapur, Nepal</h2>

      <ul>
        <li>BSc Computer Science and Information Technology</li>
        <li>Predicted Grade: A</li>
      </ul>
      <h2>
        Kathmandu Model Secondary School| Lalitpur, Nepal{" "}
        <span class="space"></span><i>April 2022 –Present</i>
      </h2>
      <ul>
        <li>+2 Science Stream</li>
        <li>Cumulative GPA: 3.50</li>
      </ul>
    </div>
  );
};
export default Education;
