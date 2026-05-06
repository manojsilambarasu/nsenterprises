var expertise = document.getElementById('expertise');

console.log("page is loaded");

const expimg = ["img1.jpg", "img2.jpg", "img3.jpg","img4.jpg","img5.jpg","img6.jpg"];
const titles = ["Bearings","Gears","Hydraulics","Electronics","Sensors","Valves"];

for (let i = 0; i < expimg.length; i++) {
    expertise.innerHTML += `
      <div class="bg-white p-4 rounded-xl shadow hover:scale-105">
        <img src="${expimg[i]}" alt="" class="h-96 w-80">
        <h3 class="font-semibold text-xl mb-2 mt-4 hover:text-blue-700">
          ${titles[i]}
        </h3>
        <p>Reliable components for smooth operations.</p>
      </div>`;
}
