export default function TestPage() {
  return (
    <div className="min-h-screen bg-red-500 p-8">
      <h1 className="text-4xl font-bold text-white mb-4">CSS Test Page</h1>
      <div className="bg-white p-4 rounded-lg shadow-lg">
        <p className="text-black text-lg">If you can see this white box with black text, Tailwind CSS is working!</p>
      </div>
      <div className="test-red mt-4">
        <p>This should be red background (custom CSS test)</p>
      </div>
      <div className="test-blue mt-4">
        <p>This should be blue background (custom CSS test)</p>
      </div>
    </div>
  );
}
