import React from 'react';

const Categories = () => {
  // Categories Data with Images
  const categories = [
    {
      id: 1,
      title: 'Herbal Remedies',
      description: 'Natural solutions for common ailments.',
      image: 'https://media.istockphoto.com/id/1245095474/photo/holy-basil-or-tulsi-leaves.webp?b=1&s=612x612&w=0&k=20&c=EVBx8eMtUBPPDz67vcJY93xPpXnp8qrfbcyB6ps3BXw=',
    },
    {
      id: 2,
      title: 'Herbal Supplements',
      description: 'Boost your health with organic supplements.',
      image: 'https://cdn.pixabay.com/photo/2015/08/25/03/52/alternative-medicine-906144_640.jpg' },
    {
      id: 3,
      title: 'Herbal Teas',
      description: 'Soothing teas to promote relaxation.',
      image: 'https://cdn.pixabay.com/photo/2018/11/23/10/47/tea-3833600_640.jpg',
    },
    {
      id: 4,
      title: 'Herbal Beauty',
      description: 'Pure skincare products for a radiant glow.',
      image: 'https://media.istockphoto.com/id/1151624334/photo/top-view-and-flat-lay-of-woman-holding-cream-on-hands-over-white-table-with-cosmetic-products.jpg?s=1024x1024&w=is&k=20&c=2Kyu_cmr0FR6hFSw2JkBqRWgVsmNHICvUvv13Vwjg5I=',
    },
    {
      id: 5,
      title: 'Herbal Health',
      description: 'Strengthen your immune system naturally.',
      image: 'https://media.istockphoto.com/id/1181042276/photo/nutritional-supplement.jpg?s=612x612&w=0&k=20&c=oslvDrZDNMNsRsjNLg1Gp0eWF9gPavK1kZxR4UGTQcg=',
    },
    {
      id: 6,
      title: 'Herbal Nutrition',
      description: 'Power your body with herbal nutrition.',
      image: 'https://media.istockphoto.com/id/615522818/photo/fruits-and-vegetables-overhead-assortment-on-colorful-background.jpg?s=612x612&w=0&k=20&c=YrvEc2MDvFAsWXrcapf0AxN-1O9-TptQ6XSXSqNz6j8=',
    },
    {
      id: 7,
      title: 'Herbal Lifestyle',
      description: 'Adopt a healthier lifestyle with herbal products.',
      image: 'https://media.istockphoto.com/id/495803382/photo/healthy-food-in-heart-and-cholesterol-diet-concept.jpg?s=612x612&w=0&k=20&c=QmH88Ht9TPgcStmU4LzGBG-avH3byl9Q_K2jMMPeSNs=',
    },
    {
      id: 8,
      title: 'Herbal Wellness',
      description: 'Complete wellness solutions with natural herbs.',
      image: 'https://media.istockphoto.com/id/1359134874/photo/doctor-putting-and-stacking-wooden-block-cube-which-print-screen-health-care-and-medical.jpg?s=612x612&w=0&k=20&c=VhS0UWqB6IuN-CIaCdhu9EJ2k5rvX939o5ovtCbRhtA=',
    },
  ];

  return (
    <div className="bg-green-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl italic  font-bold text-green-700 text-center mb-8">Categories</h2>
        <p className="text-center text-lg text-green-500 mb-10">Herbs that heal</p>
          
        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <div
              key={category.id}
              className="bg-white shadow-md rounded-xl overflow-hidden transform transition-transform hover:scale-105"
            >
              <img
                src={category.image}
                alt={category.title}
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold text-green-600 mb-2">{category.title}</h3>
                <p className="text-gray-600">{category.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Categories;
