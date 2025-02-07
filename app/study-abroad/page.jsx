import React from 'react'

const page = () => {
  return (
    <>
<div class="bg-gray-100 text-gray-800">
  <section class="relative bg-blue-600 text-white py-16 px-4 text-center">
    <h1 class="text-4xl font-bold">Study Abroad</h1>
    <p class="mt-4 text-xl">Explore new opportunities, cultures, and academic growth worldwide.</p>
  </section>

  <section class="py-16 px-4">
    <div class="max-w-7xl mx-auto text-center">
      <h2 class="text-3xl font-semibold">Why Study Abroad?</h2>
      <p class="mt-4 text-lg max-w-3xl mx-auto">
        Studying abroad offers unique benefits, including cultural exposure, career development, and expanding your academic horizons. It’s an opportunity to experience new perspectives, network globally, and grow as an individual. By studying abroad, you get to:
      </p>
      <ul class="list-disc mt-4 pl-8 text-lg max-w-3xl mx-auto">
        <li>Develop cross-cultural communication skills.</li>
        <li>Gain valuable international experience in your field of study.</li>
        <li>Enhance personal growth and independence.</li>
        <li>Build lifelong friendships with people from around the world.</li>
      </ul>
    </div>
  </section>

  <section class="bg-white py-16 px-4">
    <div class="max-w-7xl mx-auto text-center">
      <h2 class="text-3xl font-semibold">Top Study Abroad Destinations</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
        <div class="p-4 bg-gray-50 rounded-lg shadow-lg">
          <h3 class="text-xl font-bold">United States</h3>
          <p>Explore world-renowned universities and diverse cultures in the heart of the U.S. Opportunities for internships and career development are abundant.</p>
          <ul class="mt-4 text-lg">
            <li>Top Universities: Harvard, MIT, Stanford</li>
            <li>Popular Cities: New York, Los Angeles, Boston</li>
          </ul>
        </div>
        <div class="p-4 bg-gray-50 rounded-lg shadow-lg">
          <h3 class="text-xl font-bold">United Kingdom</h3>
          <p>Experience prestigious universities and rich history while studying in the UK. Ideal for students looking for a deep cultural experience alongside their studies.</p>
          <ul class="mt-4 text-lg">
            <li>Top Universities: Oxford, Cambridge, Imperial College</li>
            <li>Popular Cities: London, Edinburgh, Manchester</li>
          </ul>
        </div>
        <div class="p-4 bg-gray-50 rounded-lg shadow-lg">
          <h3 class="text-xl font-bold">Australia</h3>
          <p>Live and learn in Australia, home to top universities and stunning landscapes. Whether you're studying in bustling cities or coastal towns, Australia has something for everyone.</p>
          <ul class="mt-4 text-lg">
            <li>Top Universities: University of Sydney, University of Melbourne</li>
            <li>Popular Cities: Sydney, Melbourne, Brisbane</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="py-16 px-4 bg-gray-50">
    <div class="max-w-7xl mx-auto text-center">
      <h2 class="text-3xl font-semibold">Program Options</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
        <div class="p-4 bg-white shadow-lg rounded-lg">
          <h3 class="text-xl font-semibold">Semester/Year-Long Programs</h3>
          <p>Studying abroad for a semester or a full year allows you to fully immerse yourself in the culture while continuing your degree program.</p>
        </div>
        <div class="p-4 bg-white shadow-lg rounded-lg">
          <h3 class="text-xl font-semibold">Exchange Programs</h3>
          <p>Participate in university exchange programs where you can study at a partner institution abroad while earning credits toward your degree.</p>
        </div>
        <div class="p-4 bg-white shadow-lg rounded-lg">
          <h3 class="text-xl font-semibold">Internships & Work-Study</h3>
          <p>Gain valuable work experience in your field of study while living abroad through internship or work-study programs.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="py-16 px-4">
    <div class="max-w-7xl mx-auto text-center">
      <h2 class="text-3xl font-semibold">How to Apply</h2>
      <div class="mt-8 space-y-6 text-left">
        <h3 class="text-xl font-semibold">Step-by-Step Guide</h3>
        <ul class="list-decimal pl-6">
          <li>Research available programs and choose the one that fits your needs.</li>
          <li>Prepare necessary documents: transcripts, letters of recommendation, statement of purpose, and test scores (if applicable).</li>
          <li>Complete your online application and submit by the deadline.</li>
          <li>Schedule an interview with the study abroad advisor (if required).</li>
          <li>Once accepted, apply for a student visa and make travel arrangements.</li>
        </ul>
      </div>
    </div>
  </section>

  <section class="py-16 px-4 bg-gray-50">
    <div class="max-w-7xl mx-auto text-center">
      <h2 class="text-3xl font-semibold">Tuition Fees & Scholarships</h2>
      <p class="mt-4 text-lg max-w-3xl mx-auto">
        The cost of studying abroad can vary by destination, but there are plenty of scholarships and funding options to make it affordable. Here’s what you need to know:
      </p>
      <ul class="list-disc mt-4 pl-8 max-w-3xl mx-auto text-lg">
        <li>Average tuition fees range from $10,000 to $50,000 per year, depending on the country and university.</li>
        <li>Look for merit-based scholarships, need-based financial aid, and country-specific scholarships.</li>
        <li>Check with your home institution for study abroad funding opportunities.</li>
        <li>Consider external scholarships like the Fulbright Program, Erasmus+ (for Europe), or the DAAD Scholarship (for Germany).</li>
      </ul>
    </div>
  </section>

  <section class="py-16 px-4">
    <div class="max-w-7xl mx-auto text-center">
      <h2 class="text-3xl font-semibold">Accommodation & Living Costs</h2>
      <div class="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div class="p-4 bg-white shadow-lg rounded-lg">
          <h3 class="text-xl font-semibold">Accommodation</h3>
          <p>On-campus housing is typically affordable and convenient, but you can also explore private accommodation options. The cost can vary based on location, university, and the type of housing.</p>
        </div>
        <div class="p-4 bg-white shadow-lg rounded-lg">
          <h3 class="text-xl font-semibold">Living Costs</h3>
          <p>Monthly living costs can range from $600 to $1,500, depending on the destination. Be sure to factor in housing, food, transportation, and leisure activities.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="py-16 px-4 bg-gray-50">
    <div class="max-w-7xl mx-auto text-center">
      <h2 class="text-3xl font-semibold">Cultural Experience</h2>
      <p class="mt-4 text-lg max-w-3xl mx-auto">
        Living abroad provides the chance to immerse yourself in a new culture, make lifelong friendships, and experience activities that broaden your perspective:
      </p>
      <ul class="list-disc mt-4 pl-8 text-lg max-w-3xl mx-auto">
        <li>Engage in local festivals and cultural events.</li>
        <li>Explore regional cuisines and local traditions.</li>
        <li>Volunteer or participate in community projects.</li>
        <li>Travel and discover new countries and cities.</li>
      </ul>
    </div>
  </section>

  <section class="bg-blue-600 text-white py-16 px-4 text-center">
    <h2 class="text-3xl font-semibold">Contact Us</h2>
    <p class="mt-4 text-lg">Have questions? Reach out to our Study Abroad Office for more information and guidance.</p>
    <a href="mailto:studyabroad@university.com" class="mt-4 inline-block bg-yellow-500 text-white py-2 px-6 rounded-full">Contact Us</a>
  </section>
</div>

    </>
  )
}

export default page