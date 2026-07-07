export default function Footer() {
  return (
    <footer className="bg-black text-white px-11 py-10 h-screen flex flex-col justify-between">
      {/* Big logo row */}
      <div className="flex items-end justify-between font-[My-font1]">
        <h1 className="text-9xl font-bold">Hayler</h1>
        <div className="text-right text-neutral-400">
          <p>CEST Berlin</p>
          <p className="text-3xl font-bold text-white">10:11AM</p>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-neutral-700"></div>

      {/* Links row */}
      <div className="flex justify-between">
        {/* Work with us */}
        <div>
          <h2 className="text-xl font-bold mb-4">Work with Us</h2>
          <p>hello@studiohayler.com</p>
          <p>Rosenthaler Str. 23, Berlin, 10119</p>
          <p>9AM - 6PM</p>
        </div>

        {/* Sitemap */}
        <div className="font-[My-font2]">
          <h2 className="text-xl font-bold mb-4">Sitemap</h2>
          <div className="flex gap-16">
            <div className="flex flex-col gap-2">
              <a href="#">Index</a>
              <a href="#">Case Studies</a>
              <a href="#">Portfolio</a>
            </div>
            <div className="flex flex-col gap-2">
              <a href="#">Studio</a>
              <a href="#">Archive</a>
              <a href="#">Contact</a>
            </div>
            <div className="flex flex-col gap-2">
              <a href="#">Page 404</a>
              <a href="#">Terms</a>
              <a href="#">Help Center</a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="flex justify-between items-center">
        <p>Back to Top</p>
        <p>2026 © ClaPat. All rights reserved.</p>
        <p>Follow Us</p>
      </div>
    </footer>
  );
}
