const resultDiv = document.getElementById("result");
const checkBtn = document.getElementById("checkBtn");

checkBtn.addEventListener("click", async () => {
    const name = document.getElementById("nameInput").value.trim();

    if (!name) {
        resultDiv.innerHTML = `
            <p class="text-center text-red-500">Iltimos, ism kiriting</p>
        `;
        return
    }

resultDiv.innerHTML = `
    <div class="flex justify-center py-6">
        <img 
            src="https://i.gifer.com/ZZ5H.gif"
            class="w-10 h-10"
            alt="Loading"
        >
    </div>
`;


    try {
        const res = await fetch(`https://api.nationalize.io/?name=${name}`);
        const data = await res.json();

        resultDiv.innerHTML = "";

        data.country.forEach(c => {
            const percent = (c.probability * 100).toFixed(1);
            const code = c.country_id.toLowerCase();

            const div = document.createElement("div");
            div.className = "flex items-center gap-3";

            div.innerHTML = `
                <img 
                    src="https://flagcdn.com/w40/${code}.png"
                    class="w-10 h-6 rounded shadow"
                >
                <div class="flex-1">
                    <div class="flex justify-between text-sm font-medium text-gray-700">
                        <span>${c.country_id}</span>
                        <span>${percent}%</span>
                    </div>
                    <div class="w-full bg-gray-200 rounded-full h-2 mt-1">
                        <div
                            class="h-2 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400"
                            style="width:${percent}%"
                        ></div>
                    </div>
                </div>
            `;

            resultDiv.appendChild(div);
        });

    } catch (error) {
        resultDiv.innerHTML = `
            <p class="text-center text-red-500">Xatolik yuz berdi</p>
        `;
        console.error(error);
    }
});
