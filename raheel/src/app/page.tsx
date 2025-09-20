const Home = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4 text-green-800">Welcome to Our Madrasah</h1>
      <p className="text-lg text-gray-600 mb-6">
        A place of learning, discipline, and spiritual growth.
      </p>
      <div className="flex flex-col md:flex-row justify-center items-center gap-6">
        <img
          src="/class.jpg"
          alt="Madrasah Classroom"
          className="w-80 h-52 object-cover rounded shadow"
        />
        <img
          src="/students.jpg"
          alt="Madrasah Students"
          className="w-80 h-52 object-cover rounded shadow"
        />
      </div>
    </div>
  );
};

export default Home;
