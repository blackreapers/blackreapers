const divisions = [
    {
        name: "Air Force",
        color: "#e53935",
        className: "air-force",
        leads: [
            { name: "Grim", discord: "donny5538" }
        ],
        members: [
            { name: "-o-" },
            { name: "-o-" }
        ]
    },
    {
        name: "Crusaders",
        color: "#b71c1c",
        className: "crusaders",
        leads: [
            { name: "Graves" }
        ],
        members: [
            { name: "-o-" },
            { name: "-o-" }
        ]
    },
    {
        name: "NSWDG",
        color: "#212121",
        className: "nswdg",
        leads: [
            { name: "Ghost", discord: "tenghostik" },
            { name: "Maverick", discord: "mat1sfx" },
            { name: "Dugg", discord: "xenorris" }
        ],
        members: []
    }
];

function createDivisionElement(div) {
    const divEl = document.createElement('div');
    divEl.className = `division ${div.className}`;

    // Název divize
    const h2 = document.createElement('h2');
    h2.textContent = div.name;
    divEl.appendChild(h2);

    // Vedení
    if (div.leads && div.leads.length) {
        const leadsList = document.createElement('ul');
        leadsList.className = 'leads';
        div.leads.forEach(lead => {
            const li = document.createElement('li');
            li.innerHTML = lead.name +
                (lead.discord ? ` <span class="discord">${lead.discord}</span>` : '');
            leadsList.appendChild(li);
        });
        divEl.appendChild(leadsList);
    }

    // Členové
    if (div.members && div.members.length) {
        const membersList = document.createElement('ul');
        membersList.className = 'members';
        div.members.forEach(member => {
            const li = document.createElement('li');
            li.textContent = member.name;
            membersList.appendChild(li);
        });
        divEl.appendChild(membersList);
    }

    // Popis (jen NSWDG)
    if (div.description) {
        const desc = document.createElement('div');
        desc.className = 'description';
        desc.innerHTML = div.description;
        divEl.appendChild(desc);
    }

    return divEl;
}

// Načtení divizí
function loadDivisions() {
    const container = document.getElementById('divisionsContainer');
    
    divisions.forEach(div => {
        const divElement = createDivisionElement(div);
        container.appendChild(divElement);
    });
}

// Spuštění po načtení stránky
document.addEventListener('DOMContentLoaded', loadDivisions);
