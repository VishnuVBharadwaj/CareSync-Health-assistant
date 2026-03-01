const doctorInfo = {
    name: "Dr. Vaishnavi",
    contact: "9947890988"
};
const hospitals = [
    {
        name: "medicover hospital",
        address: " D.No: 51/1E2, 51/1E3, 51/1E4, near RTC Bus Stand, Kurnool, Andhra Pradesh 518003",
        contact: "9876543210",
        map: "https://maps.app.goo.gl/FSLw14NPDTy7G6mk8"
    },
    {
        name: "KIMS hospital",
        address: "near New Ayyapa Swamy Temple, Kalluru, Kurnool, Kalluru, Andhra Pradesh 518002",
        contact: "9123456780",
        map: "https://maps.app.goo.gl/5zzjct87udQ2sAPo8"
    },
    {
        name: "RR hospital",
        address: " Bhagya Nagar, River View Colony, Kurnool, Andhra Pradesh 518004",
        contact: "9988776655",
        map: "https://maps.app.goo.gl/8Uaz2P8q5NLjYUkd7"
    }
];
const symptoms = [
    "fever","cough","headache","fatigue",
    "nausea","vomiting","breathing difficulty",
    "chest pain","sore throat","runny nose",
    "body pain","chills","joint pain","rash",
    "dizziness","abdominal pain","weight loss",
    "night sweats","frequent urination","blurred vision"
];

const diseaseDatabase = [

    { name:"Common Cold",
      symptoms:["cough","sore throat","runny nose"],
      severity:"mild"
    },

    { name:"Flu",
      symptoms:["fever","cough","fatigue","headache","body pain"],
      severity:"moderate"
    },

    { name:"COVID-19",
      symptoms:["fever","cough","breathing difficulty","fatigue"],
      severity:"severe"
    },

    { name:"Asthma",
      symptoms:["breathing difficulty","chest pain","cough"],
      severity:"severe"
    },

    { name:"Food Poisoning",
      symptoms:["nausea","vomiting","abdominal pain","fatigue"],
      severity:"moderate"
    },

    { name:"Malaria",
      symptoms:["fever","chills","body pain","headache"],
      severity:"severe"
    },

    { name:"Dengue",
      symptoms:["fever","joint pain","rash","body pain"],
      severity:"severe"
    },

    { name:"Typhoid",
      symptoms:["fever","abdominal pain","fatigue","headache"],
      severity:"moderate"
    },

    { name:"Migraine",
      symptoms:["headache","nausea","dizziness"],
      severity:"moderate"
    },

    { name:"Pneumonia",
      symptoms:["fever","cough","breathing difficulty","chest pain"],
      severity:"severe"
    },

    { name:"Tuberculosis",
      symptoms:["cough","weight loss","night sweats","fever"],
      severity:"severe"
    },

    { name:"Anemia",
      symptoms:["fatigue","dizziness","blurred vision"],
      severity:"moderate"
    },

    { name:"Diabetes",
      symptoms:["frequent urination","blurred vision","fatigue"],
      severity:"moderate"
    },

    { name:"Hypertension",
      symptoms:["headache","chest pain","dizziness"],
      severity:"moderate"
    },

    { name:"Gastritis",
      symptoms:["abdominal pain","nausea","vomiting"],
      severity:"mild"
    }
];

const symptomList = document.getElementById("symptomList");

symptoms.forEach(symptom => {
    symptomList.innerHTML += `
        <label>
            <input type="checkbox" value="${symptom}">
            ${symptom}
        </label>
    `;
});

function detectDisease() {

    const selected = Array.from(
        document.querySelectorAll("input[type=checkbox]:checked")
    ).map(cb => cb.value);

    const resultsDiv = document.getElementById("results");
    resultsDiv.innerHTML = "";

    if(selected.length === 0){
        alert("Select at least one symptom.");
        return;
    }

    let scored = diseaseDatabase.map(disease => {
        let score = disease.symptoms.filter(sym =>
            selected.includes(sym)
        ).length;

        let percentage = (score / disease.symptoms.length) * 100;

        return {...disease, percentage};
    });

    scored = scored
        .filter(d => d.percentage > 0)
        .sort((a,b) => b.percentage - a.percentage)
        .slice(0,3);

    if(scored.length === 0){
        resultsDiv.innerHTML = `
            <div class="result-card">
                No strong match found. Please consult a doctor.
            </div>
        `;
        return;
    }

    scored.forEach(d => {
        resultsDiv.innerHTML += `
            <div class="result-card">
                <h3>${d.name}
                    <span class="badge ${d.severity}">
                        ${d.severity.toUpperCase()}
                    </span>
                </h3>

                <div class="progress-bar">
                    <div class="progress ${d.severity}" 
                         style="width:${d.percentage}%">
                    </div>
                </div>

                <p>Match: ${d.percentage.toFixed(0)}%</p>
                <p><strong>Doctor:</strong> ${doctorInfo.name}</p>
                <p><strong>Contact:</strong> ${doctorInfo.contact}</p>
            </div>
        `;
    });

    saveHistory(selected);
}

function saveHistory(symptoms){
    let history = JSON.parse(localStorage.getItem("history")) || [];
    history.push(symptoms.join(", "));
    localStorage.setItem("history", JSON.stringify(history));
    renderHistory();
}

function renderHistory(){
    const historyList = document.getElementById("historyList");
    let history = JSON.parse(localStorage.getItem("history")) || [];
    historyList.innerHTML = "";

    if(history.length === 0){
        historyList.innerHTML = "<li>No previous checks found.</li>";
        return;
    }

    history.forEach(item => {
        historyList.innerHTML += `<li>${item}</li>`;
    });
}

function clearHistory(){
    if(confirm("Are you sure you want to clear history?")){
        localStorage.removeItem("history");
        renderHistory();
    }
}
function renderHospitals() {

    const hospitalList = document.getElementById("hospitalList");
    hospitalList.innerHTML = "";

    hospitals.forEach(hospital => {
        hospitalList.innerHTML += `
            <div class="hospital-card">
                <h4>${hospital.name}</h4>
                <p><strong>Address:</strong> ${hospital.address}</p>
                <p><strong>Contact:</strong> ${hospital.contact}</p>
                <a href="${hospital.map}" target="_blank" class="map-link">
                    View on Map
                </a>
            </div>
        `;
    });
}
renderHistory();
renderHospitals();