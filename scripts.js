// Get cardContainer ,  add Button 
const cardContainer = document.getElementById('cardContainer'); 
const addButton = document.getElementById('addButton'); 

// Create Check Card Container Function

const checkCard = () => {
    const emptyMessage = document.querySelector('.empty-message');
    
    if(cardContainer.children.length === 0 ){
        if(!emptyMessage) {
            const p = document.createElement('p');
            p.className = `empty-message text-slate-100 text-center`; 
            p.textContent = `Belum Ada Habit`;
            cardContainer.appendChild(p); 

        }else {
            emptyMessage.remove(); 
        }
    }   
};

checkCard(); 

// Create Card Render Function

const renderCard = (card) => {
  const container = document.createElement("div");
  container.className =
    "rounded-2xl bg-[rgba(255,255,255,0.1)] backdrop-blur-md p-6 border border-slate-400/40 shadow-lg hover:shadow-xl transition-all duration-300";

  container.innerHTML = `
    <div class="flex flex-col gap-4">
      <!-- Header -->
      <header class="flex justify-between items-center">
        <h1 class="font-semibold text-slate-100 text-2xl tracking-wide">${card.habitName}</h1>
        <span class="px-3 py-1 rounded-md text-sm font-medium text-pink-200 bg-purple-800/60 border border-purple-500/40">
          ${card.kategori}
        </span>
      </header>

      <!-- Progress Info -->
      <div class="w-full">
        <div class="flex justify-between text-sm mb-2">
          <p class="text-slate-400">Progress</p>
          <p class="text-slate-100 font-semibold progress-text">${card.progress}/${card.target}</p>
        </div>
        <progress value="${card.progress}" max="${card.target}" class=" w-full h-3 appearance-none [&::-webkit-progress-bar]:bg-slate-900/40 [&::-webkit-progress-value]:bg-gradient-to-r [&::-webkit-progress-value]:from-pink-500 [&::-webkit-progress-value]:to-purple-500"></progress>
      </div>

      <!-- Status Info -->
      <div id="infoText" class="text-yellow-400 bg-yellow-800/20 flex gap-2 items-center px-3 py-2 rounded-md text-lg font-medium w-fit">
        📝 <p class="hidden md:block">Pending</p>
      </div>

      <!-- Buttons -->
      <div class="grid grid-cols-2 gap-3 mt-3">
        <button id="plusBtn"
          class="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-xl transition-all duration-200 shadow-md">
          + 1 Hari
        </button>
        <button id="deleteBtn"
          class="bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded-xl transition-all duration-200 shadow-md">
          🗑️ Hapus
        </button>
      </div>
    </div>
  `;

  cardContainer.appendChild(container);

  // GET ALL ID

  const plusBtn = container.querySelector("#plusBtn");
  const infoText = container.querySelector("#infoText");
  const progressBar = container.querySelector("progress");
  const deleteBtn = container.querySelector("#deleteBtn");
  const progressText = container.querySelector('.progress-text')

  plusBtn.addEventListener("click", (e) => {
    e.preventDefault();
    card.addProgress();
    progressBar.value = card.progress;
    progressText.textContent = `${card.progress}/${card.target}`;

    if (card.progress < card.target) {
      infoText.className =
        "text-blue-400 bg-blue-800/20 flex gap-2 items-center px-3 py-2 rounded-md text-lg font-medium w-fit";
      infoText.innerHTML = `📈 <p class="hidden md:block">Progress</p>`;
    }

    if (card.progress >= card.target) {
      infoText.className =
        "text-green-400 bg-green-800/20 flex gap-2 items-center px-3 py-2 rounded-md text-lg font-medium w-fit";
      infoText.innerHTML = `✅ <p class="hidden md:block">Completed</p>`;
      plusBtn.classList.add("hidden");
    }
  });

  deleteBtn.addEventListener("click", (e) => {
    e.preventDefault();
    container.remove();
    checkCard(); // update pesan kosong kalau semua card dihapus
  });
};


// Create Form Render Function 

const renderForm = () => {

    const formWrapper = document.getElementById('formWrapper'); 

    const container = document.createElement('div'); 
    container.className = `rounded-xl border border-slate-400 bg-[rgba(255,255,255,0.05)] p-5.5`;

    container.innerHTML = 
    `
    <div class="flex text-left justify-start mb-1.5">
        <h1 class="text-slate-100 text-2xl font-semibold" > Tambah Habit Baru </h1> 
    </div>
    <form method="POST">
        <div class="mb-3">
            <label for="fHabitName" class="text-lg font-semibold text-slate-400 block mb-1.5"> Nama Habit </label>
            <input type="text" id="fHabitName" class="text-slate-50 w-full px-5 py-5 rounded-xl border border-slate-400 text-lg outline-none  focus:border-purple-500" placeholder="Contoh : Olahraga Pagi">  
        </div> 
        <div class="mb-3">
            <label for="fKategori" class="text-lg font-semibold text-slate-400 block mb-1.5">kategori </label>
            <input type="text" id="fKategori" class="text-slate-50 w-full px-5 py-5 rounded-xl border border-slate-400 text-lg outline-none  focus:border-purple-500" placeholder="Contoh : Healty , Study , Work">  
        </div> 
        <div class="mb-3">
            <label for="fTarget" class="text-lg font-semibold text-slate-400 block mb-1.5"> Target (hari) </label>
            <input type="number" id="fTarget" class="text-slate-50 w-full px-5 py-5 rounded-xl border border-slate-400 text-lg outline-none  focus:border-purple-500" placeholder="Contoh : 7">  
        </div> 
        <div class="grid grid-cols-2 gap-5 ">
            <button id="saveBtn" type="button" class="text-slate-50 w-full p-5 rounded-xl  font-medium  bg-green-500 hover:bg-green-600 hover:shadow-inner transition-all duration-150"> Simpan </button> 
            <button id="canceledBtn" type="button" class="p-5 rounded-xl text-slate-100 font-medium  bg-slate-500/50 hover:bg-slate-400/20 hover:shadow-inner transition-all duration-150"> Batal </button> 
        </div>
    </form> 
    `; 

    formWrapper.appendChild(container); 

    // Get Save Button 
    const saveBtn = document.getElementById('saveBtn');
    saveBtn.addEventListener('click', (e) => {
        e.preventDefault();

        const fHabitName = document.getElementById('fHabitName').value.trim();
        const fKategori = document.getElementById('fKategori').value.trim();
        const fTarget = document.getElementById('fTarget').value.trim();

        if (!fHabitName || !fKategori || !fTarget) {
            alert('Semua Field Wajib Diisi!');
            return;
        }

        function Habit(habitName, kategori, target) {
            this.habitName = habitName;
            this.kategori = kategori;
            this.progress = 0;
            this.target = target;
            this.addProgress = function () {
            this.progress++;
            };
        }

        const newHabit = new Habit(fHabitName, fKategori, fTarget);
        renderCard(newHabit);
        checkCard(); // dipanggil setelah renderCard biar deteksi card baru

        // Close & Reset Form
        container.remove();
        addButton.classList.remove('hidden');
    });


    // Get Canceled Button 
    const canceledBtn = document.getElementById('canceledBtn');
    canceledBtn.addEventListener('click', (e)=> {
        e.preventDefault(); 

        document.querySelector('form').reset(); 
        container.remove(); 
        addButton.classList.remove('hidden');
    });
}


// Create Add Button Function 

addButton.addEventListener('click', (e)=> {
    e.preventDefault(); 

    addButton.classList.add('hidden'); 
    renderForm(); 
});