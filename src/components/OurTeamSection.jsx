import React from 'react';
import CustomSwiper from './CustomSwiper';

const teamData = [
  {
    name: 'Hassan Abbass',
    designation: 'Chief Executive Officer',
    image: 'assets/img/01.png',
    linkedin: '#',
  },
  {
    name: 'Muhammad Ali',
    designation: 'CTIO – Technology',
    image: 'assets/img/02.png',
    linkedin: 'https://www.linkedin.com/in/muhammad-ali-135/',
  },
  {
    name: 'Brig Syed Imran Akhtar (Retd)',
    designation: 'Company Secretary - Corporate Affairs',
    image: 'assets/img/03.png',
    linkedin: 'https://www.linkedin.com/in/syedimranakhtar/',
  },
  {
    name: 'Tauseef Aslam',
    designation: 'Chief Information Security Officer',
    image: 'assets/img/07.png',
    linkedin: 'https://www.linkedin.com/in/tauseefaslam/',
  },
  {
    name: 'Ashar Irshad',
    designation: 'Director Marketing - Commercial',
    image: 'assets/img/04.png',
    linkedin: 'https://www.linkedin.com/in/ashar-irshad-pmp%C2%AE-ab13535/',
  },
  {
    name: 'Qasim Nawaz',
    designation: 'Head of HR',
    image: 'assets/img/Head-of-HR.jpg',
    linkedin: 'https://www.linkedin.com/in/qasim-nawaz-b852726',
  },
  {
    name: 'Omar Ahmed',
    designation: 'Manager Procurement - Supply Chain',
    image: 'assets/img/06.png',
    linkedin: 'https://www.linkedin.com/in/omar-ahmad-3b0a8216/',
  },
  {
    name: 'Ali Raza',
    designation: 'Senior Manager Marketing - Commercial',
    image: 'assets/img/05.png',
    linkedin: 'https://www.linkedin.com/in/ali-raza-7876851a/',
  },
];

const TeamPage = () => {
  return <CustomSwiper teamMembers={teamData} />;
};

export default TeamPage;