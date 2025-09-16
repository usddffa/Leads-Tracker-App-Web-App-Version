// chrome://extensions
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-app.js"
import { getDatabase, 
         ref, 
         push, 
         onValue, 
         remove} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-database.js"

const firebaseConfig = {
    databaseURL: "https://leads-tracker-app-bf511-default-rtdb.asia-southeast1.firebasedatabase.app/"
}

const app = initializeApp(firebaseConfig)
const database = getDatabase(app)
const referenceDB = ref(database, "saved-tabs")

//let myLeads = []
const inputEl = document.querySelector('#input-el')
const inputBtn = document.querySelector("#input-btn")
const ulEl = document.querySelector('#ul-el')
const deleteBtn = document.getElementById("delete-btn")
//const tabBtn = document.getElementById("tab-btn")

//const leadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads"))

// if (leadsFromLocalStorage) {
//     myLeads = leadsFromLocalStorage
//     render(myLeads)
// }

// tabBtn.addEventListener("click", function(){    
//     chrome.tabs.query({active: true, currentWindow: true}, function(tabs){
//         myLeads.push(tabs[0].url)
//         localStorage.setItem("myLeads", JSON.stringify(myLeads) )
//         render(myLeads)
//     })
// })


// tabBtn.addEventListener("click", async function(){
//     const tabs = await chrome.tabs.query({active: true, currentWindow: true});
    
//     myLeads.push(tabs[0].url);
//     localStorage.setItem("myLeads", JSON.stringify(myLeads));
//     render(myLeads);
// })

function render(leads) {
    let listItems = ''
    for (let i = 0; i < leads.length; i++) {
        //listItems += '<li>' + '<a href="' + myLeads[i] + '" target="_blank">' + myLeads[i] + '</a>' + '</li>'
        //use template string
            listItems += `
                <li>
                    <a href='${leads[i]}' target='_blank'>
                        ${leads[i]}
                    </a>
                </li>
            `
        // const li = document.createElement('li')
        // li.textContent = myLeads[i]
        // ulEl.append(li)
     console.log(listItems)
    }
    ulEl.innerHTML = listItems
}

onValue(referenceDB, function(snapshot) {
    const doesntExist = snapshot.exists()
    if(doesntExist) {
        const snapshotValues = snapshot.val()
        const leads = Object.values(snapshotValues)
        render(leads)
    }
})

deleteBtn.addEventListener('click', function () {
    remove(referenceDB)
    ulEl.innerHTML = " "
    //localStorage.clear()
    //myLeads = []
    //render(myLeads)
})

inputBtn.addEventListener('click', function(){
    push(referenceDB, inputEl.value)
    inputEl.value= ' '
    //ocalStorage.setItem("myLeads", JSON.stringify(myLeads))
    //render(myLeads)

    //localStorage.getItem("myLeads")

})
