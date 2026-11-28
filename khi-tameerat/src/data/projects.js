// Construction
import c_house1 from '../assets/images/construction-images/constructionHouse1.png';
import c_house2 from '../assets/images/construction-images/constructionhouse2.png';
import c_house3 from '../assets/images/construction-images/constp1i3.jpeg';
import c_house4 from '../assets/images/construction-images/constp1i4.jpeg';
import c_house5 from '../assets/images/construction-images/constp1i5.jpeg';
import c_house6 from '../assets/images/construction-images/constp1i6.jpeg';
import c_office1 from '../assets/images/construction-images/constructionoffice1.png';
import c_office2 from '../assets/images/construction-images/constructionoffice2.png';
import c_office3 from '../assets/images/construction-images/constructionoffice3.jpeg';
import c_wall1 from '../assets/images/construction-images/Reconstruction.jpeg';
import c_wall2 from '../assets/images/construction-images/reconstruction2.jpeg';

// Estimation
import e1_1 from '../assets/images/estimation/project1/1.jpg';
import e1_2 from '../assets/images/estimation/project1/2.jpg';
import e1_3 from '../assets/images/estimation/project1/3.jpg';
import e1_4 from '../assets/images/estimation/project1/4.jpg';
import e1_5 from '../assets/images/estimation/project1/5.jpg';
import e2_1 from '../assets/images/estimation/project2/1.jpg';
import e2_2 from '../assets/images/estimation/project2/2.jpg';
import e2_3 from '../assets/images/estimation/project2/3.jpg';
import e2_4 from '../assets/images/estimation/project2/4.jpg';
import e2_5 from '../assets/images/estimation/project2/5.jpg';
import e2_6 from '../assets/images/estimation/project2/6.jpg';
import e2_7 from '../assets/images/estimation/project2/7.jpg';
import e3_1 from '../assets/images/estimation/project3/1.jpg';
import e3_2 from '../assets/images/estimation/project3/2.jpg';
import e3_3 from '../assets/images/estimation/project3/3.jpg';
import e4_1 from '../assets/images/estimation/project4/1.jpeg';
import e4_2 from '../assets/images/estimation/project4/2.jpeg';
import e4_3 from '../assets/images/estimation/project4/3.jpeg';
import e5_1 from '../assets/images/estimation/project5/1.jpeg';
import e5_2 from '../assets/images/estimation/project5/2.jpeg';
import e5_3 from '../assets/images/estimation/project5/3.jpeg';

// Renovation
import r_house1 from '../assets/images/Renovation_images/14MarlaHouse1.jpeg';
import r_house2 from '../assets/images/Renovation_images/14MarlaHouse2.jpeg';
import r_house3 from '../assets/images/Renovation_images/14MarlaHouse3.jpeg';
import r_sports1 from '../assets/images/Renovation_images/SportsComplex1.jpeg';
import r_sports2 from '../assets/images/Renovation_images/SportsComplex2.jpeg';
import r_sports3 from '../assets/images/Renovation_images/SportsComplex3.jpeg';
import r_ware1 from '../assets/images/Renovation_images/chakshahzad1.jpeg';
import r_ware2 from '../assets/images/Renovation_images/chakshahzad2.jpeg';

export const projects = {
  construction: [
    {
      title: 'Impact Wall, Khushal CNG',
      location: 'Charsadda, Pakistan',
      description:
        'Restoring and reinforcing a structural barrier to ensure safety and durability against high-impact forces.',
      images: [c_wall1, c_wall2],
    },
    {
      title: 'Business Workspace, KSN Office',
      location: 'Rawalpindi, Pakistan',
      description:
        'Planning, designing and building a functional, efficient workspace to support day-to-day business operations.',
      images: [c_office1, c_office2, c_office3],
    },
    {
      title: 'Residential Houses',
      location: 'Pakistan',
      description:
        'Transforming plots into homes with expert craftsmanship and quality materials.',
      images: [c_house1, c_house2, c_house3, c_house4, c_house5, c_house6],
    },
  ],
  estimation: [
    {
      title: 'Hotel — Quantity Takeoff & Cost Estimate',
      location: 'Fairfield, USA',
      description:
        'Comprehensive quantity takeoff and cost estimation for a multi-storey hotel development.',
      images: [e1_1, e1_2, e1_3, e1_4, e1_5],
    },
    {
      title: 'Glenfields Schools Renovation',
      location: 'USA',
      description:
        'Detailed quantity takeoff and cost estimation for the renovation of Glenfields schools.',
      images: [e2_1, e2_2, e2_3, e2_4, e2_5, e2_6, e2_7],
    },
    {
      title: 'Business Center',
      location: 'Tennessee, USA',
      description:
        'Accurate quantity takeoff and cost estimation for a commercial business center.',
      images: [e3_1, e3_2, e3_3],
    },
    {
      title: 'Masjid Al Habib — Second Floor',
      location: 'PWD, Pakistan',
      description:
        'Centerline plan, reinforcement plan and elevation drawings for the second floor.',
      images: [e4_1, e4_2, e4_3],
    },
    {
      title: 'Woodford State School — Grading Report',
      location: 'USA',
      description:
        'Grading report for new amenities at Woodford State School.',
      images: [e5_1, e5_2, e5_3],
    },
  ],
  renovation: [
    {
      title: 'Residential Houses',
      location: 'Pakistan',
      description:
        'Tailored home renovations that blend functionality with aesthetic appeal.',
      images: [r_house1, r_house2, r_house3],
    },
    {
      title: 'Sports Complex Refurbishment',
      location: 'Islamabad, Pakistan',
      description:
        'A comprehensive refurbishment enhancing facilities for athletes and visitors alike.',
      images: [r_sports1, r_sports2, r_sports3],
    },
    {
      title: 'iDress Warehouse',
      location: 'Islamabad, Pakistan',
      description:
        'Modernising infrastructure and optimising storage for improved operational efficiency.',
      images: [r_ware1, r_ware2],
    },
  ],
};

export const totalProjects = Object.values(projects).flat().length;
