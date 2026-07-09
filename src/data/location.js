const locations = {
  Rajasthan: [
    { name: "Jaipur", latitude: 26.9124, longitude: 75.7873 },
    { name: "Jodhpur", latitude: 26.2389, longitude: 73.0243 },
    { name: "Udaipur", latitude: 24.5854, longitude: 73.7125 },
    { name: "Kota", latitude: 25.2138, longitude: 75.8648 },
    { name: "Ajmer", latitude: 26.4499, longitude: 74.6399 },
    { name: "Bikaner", latitude: 28.0229, longitude: 73.3119 },
  ],

  Punjab: [
    { name: "Ludhiana", latitude: 30.901, longitude: 75.8573 },
    { name: "Amritsar", latitude: 31.634, longitude: 74.8723 },
    { name: "Jalandhar", latitude: 31.326, longitude: 75.5762 },
    { name: "Patiala", latitude: 30.3398, longitude: 76.3869 },
    { name: "Bathinda", latitude: 30.211, longitude: 74.9455 },
    { name: "Mohali", latitude: 30.7046, longitude: 76.7179 },
  ],

  Maharashtra: [
    { name: "Mumbai", latitude: 19.076, longitude: 72.8777 },
    { name: "Pune", latitude: 18.5204, longitude: 73.8567 },
    { name: "Nagpur", latitude: 21.1458, longitude: 79.0882 },
    { name: "Nashik", latitude: 19.9975, longitude: 73.7898 },
    { name: "Aurangabad", latitude: 19.8762, longitude: 75.3433 },
    { name: "Solapur", latitude: 17.6599, longitude: 75.9064 },
  ],

  Karnataka: [
    { name: "Bengaluru", latitude: 12.9716, longitude: 77.5946 },
    { name: "Mysuru", latitude: 12.2958, longitude: 76.6394 },
    { name: "Mangaluru", latitude: 12.9141, longitude: 74.856 },
    { name: "Hubballi", latitude: 15.3647, longitude: 75.124 },
    { name: "Belagavi", latitude: 15.8497, longitude: 74.4977 },
    { name: "Shivamogga", latitude: 13.9299, longitude: 75.5681 },
  ],

  "Uttar Pradesh": [
    { name: "Lucknow", latitude: 26.8467, longitude: 80.9462 },
    { name: "Kanpur", latitude: 26.4499, longitude: 80.3319 },
    { name: "Agra", latitude: 27.1767, longitude: 78.0081 },
    { name: "Varanasi", latitude: 25.3176, longitude: 82.9739 },
    { name: "Prayagraj", latitude: 25.4358, longitude: 81.8463 },
    { name: "Noida", latitude: 28.5355, longitude: 77.391 },
  ],

  Gujarat: [
    { name: "Ahmedabad", latitude: 23.0225, longitude: 72.5714 },
    { name: "Surat", latitude: 21.1702, longitude: 72.8311 },
    { name: "Vadodara", latitude: 22.3072, longitude: 73.1812 },
    { name: "Rajkot", latitude: 22.3039, longitude: 70.8022 },
    { name: "Gandhinagar", latitude: 23.2156, longitude: 72.6369 },
    { name: "Bhavnagar", latitude: 21.7645, longitude: 72.1519 },
  ],

  Haryana: [
    { name: "Gurugram", latitude: 28.4595, longitude: 77.0266 },
    { name: "Faridabad", latitude: 28.4089, longitude: 77.3178 },
    { name: "Panipat", latitude: 29.3909, longitude: 76.9635 },
    { name: "Ambala", latitude: 30.3782, longitude: 76.7767 },
    { name: "Karnal", latitude: 29.6857, longitude: 76.9905 },
    { name: "Hisar", latitude: 29.1492, longitude: 75.7217 },
  ],

  "Madhya Pradesh": [
    { name: "Bhopal", latitude: 23.2599, longitude: 77.4126 },
    { name: "Indore", latitude: 22.7196, longitude: 75.8577 },
    { name: "Gwalior", latitude: 26.2183, longitude: 78.1828 },
    { name: "Jabalpur", latitude: 23.1815, longitude: 79.9864 },
    { name: "Ujjain", latitude: 23.1765, longitude: 75.7885 },
    { name: "Sagar", latitude: 23.8388, longitude: 78.7378 },
  ],

  Bihar: [
    { name: "Patna", latitude: 25.5941, longitude: 85.1376 },
    { name: "Gaya", latitude: 24.7914, longitude: 85.0002 },
    { name: "Muzaffarpur", latitude: 26.1197, longitude: 85.391 },
    { name: "Bhagalpur", latitude: 25.2425, longitude: 86.9842 },
    { name: "Darbhanga", latitude: 26.1542, longitude: 85.8918 },
  ],

  Jharkhand: [
    { name: "Ranchi", latitude: 23.3441, longitude: 85.3096 },
    { name: "Jamshedpur", latitude: 22.8046, longitude: 86.2029 },
    { name: "Dhanbad", latitude: 23.7957, longitude: 86.4304 },
    { name: "Bokaro", latitude: 23.6693, longitude: 86.1511 },
    { name: "Deoghar", latitude: 24.4852, longitude: 86.6948 },
  ],

  "West Bengal": [
    { name: "Kolkata", latitude: 22.5726, longitude: 88.3639 },
    { name: "Howrah", latitude: 22.5958, longitude: 88.2636 },
    { name: "Siliguri", latitude: 26.7271, longitude: 88.3953 },
    { name: "Durgapur", latitude: 23.5204, longitude: 87.3119 },
    { name: "Asansol", latitude: 23.6739, longitude: 86.9524 },
  ],

  TamilNadu: [
    { name: "Chennai", latitude: 13.0827, longitude: 80.2707 },
    { name: "Coimbatore", latitude: 11.0168, longitude: 76.9558 },
    { name: "Madurai", latitude: 9.9252, longitude: 78.1198 },
    { name: "Salem", latitude: 11.6643, longitude: 78.146 },
    { name: "Tiruchirappalli", latitude: 10.7905, longitude: 78.7047 },
  ],

  Telangana: [
    { name: "Hyderabad", latitude: 17.385, longitude: 78.4867 },
    { name: "Warangal", latitude: 17.9689, longitude: 79.5941 },
    { name: "Nizamabad", latitude: 18.6725, longitude: 78.0941 },
    { name: "Karimnagar", latitude: 18.4386, longitude: 79.1288 },
  ],

  Kerala: [
    { name: "Thiruvananthapuram", latitude: 8.5241, longitude: 76.9366 },
    { name: "Kochi", latitude: 9.9312, longitude: 76.2673 },
    { name: "Kozhikode", latitude: 11.2588, longitude: 75.7804 },
    { name: "Thrissur", latitude: 10.5276, longitude: 76.2144 },
    { name: "Kannur", latitude: 11.8745, longitude: 75.3704 },
  ],

  Odisha: [
    { name: "Bhubaneswar", latitude: 20.2961, longitude: 85.8245 },
    { name: "Cuttack", latitude: 20.4625, longitude: 85.883 },
    { name: "Rourkela", latitude: 22.2604, longitude: 84.8536 },
    { name: "Sambalpur", latitude: 21.4669, longitude: 83.9812 },
  ],

  Assam: [
    { name: "Guwahati", latitude: 26.1445, longitude: 91.7362 },
    { name: "Dibrugarh", latitude: 27.4728, longitude: 94.912 },
    { name: "Silchar", latitude: 24.8333, longitude: 92.7789 },
    { name: "Jorhat", latitude: 26.7509, longitude: 94.2037 },
  ],

  Uttarakhand: [
    { name: "Dehradun", latitude: 30.3165, longitude: 78.0322 },
    { name: "Haridwar", latitude: 29.9457, longitude: 78.1642 },
    { name: "Rishikesh", latitude: 30.0869, longitude: 78.2676 },
    { name: "Haldwani", latitude: 29.2183, longitude: 79.513 },
    { name: "Nainital", latitude: 29.3919, longitude: 79.4542 },
  ],

  "Himachal Pradesh": [
    { name: "Shimla", latitude: 31.1048, longitude: 77.1734 },
    { name: "Dharamshala", latitude: 32.219, longitude: 76.3234 },
    { name: "Manali", latitude: 32.2432, longitude: 77.1892 },
    { name: "Solan", latitude: 30.9045, longitude: 77.0967 },
    { name: "Mandi", latitude: 31.7087, longitude: 76.932 },
  ],

  Goa: [
    { name: "Panaji", latitude: 15.4909, longitude: 73.8278 },
    { name: "Margao", latitude: 15.2832, longitude: 73.9862 },
    { name: "Vasco da Gama", latitude: 15.386, longitude: 73.844 },
  ],

  Delhi: [
    { name: "New Delhi", latitude: 28.6139, longitude: 77.209 },
    { name: "Dwarka", latitude: 28.5921, longitude: 77.046 },
    { name: "Rohini", latitude: 28.7383, longitude: 77.0822 },
  ],
};

export default locations;