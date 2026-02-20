let input1 = document.getElementById("sai")
let input2 = document.getElementById("sasi")
let input3 = document.getElementById("varun")
let table = document.getElementById("table")

let updateInput = document.getElementById("updateinput")
let updateBtn = document.getElementById("update")

let deleteInput = document.getElementById("deleteinput")
let deleteBtn = document.getElementById("buttond")

// Create table header
function createHeader() {
    table.innerHTML = ""
    let tr = document.createElement("tr")

    let th1 = document.createElement("th")
    th1.textContent = "Name"
    tr.appendChild(th1)

    let th2 = document.createElement("th")
    th2.textContent = "Batch"
    tr.appendChild(th2)

    let th3 = document.createElement("th")
    th3.textContent = "City"
    tr.appendChild(th3)

    table.appendChild(tr)
}

// Get data from localStorage
function getData() {
    let data = localStorage.getItem("arr")
    return data ? JSON.parse(data) : []
}

let array = getData()

// Display existing data
function displayData() {
    createHeader()
    for (let obj of array) {
        createRow(obj.user, obj.batch, obj.citi)
    }
}

// Create row
function createRow(user, batch, city) {
    let tr = document.createElement("tr")

    let td1 = document.createElement("td")
    td1.textContent = user
    tr.appendChild(td1)

    let td2 = document.createElement("td")
    td2.textContent = batch
    tr.appendChild(td2)

    let td3 = document.createElement("td")
    td3.textContent = city
    tr.appendChild(td3)

    table.appendChild(tr)
}

// ADD FUNCTION
function addBtn() {

    let user = input1.value.trim()
    let batch = input2.value.trim()
    let city = input3.value.trim()

    if (user === "" || batch === "" || city === "") {
        alert("Enter all values")
        return
    }

    for (let obj of array) {
        if (obj.user === user) {
            alert("Name already exists")
            return
        }
    }

    let newObj = { user, batch, citi: city }
    array.push(newObj)

    localStorage.setItem("arr", JSON.stringify(array))

    displayData()

    input1.value = ""
    input2.value = ""
    input3.value = ""
}

// DELETE FUNCTION
deleteBtn.onclick = function () {

    let name = deleteInput.value.trim()

    if (name === "") {
        alert("Enter name to delete")
        return
    }

    let index = array.findIndex(obj => obj.user === name)

    if (index === -1) {
        alert("No data found")
        deleteInput.value=""
        return
    }

    array.splice(index, 1)

    localStorage.setItem("arr", JSON.stringify(array))

    displayData()

    deleteInput.value = ""
}

// UPDATE FUNCTION
let updateIndex = null

updateBtn.onclick = function () {

    let name = updateInput.value.trim()

    // Step 1: Click Update
    if (updateBtn.textContent === "Update") {

        updateIndex = array.findIndex(obj => obj.user === name)

        if (updateIndex === -1) {
            alert("No data found")
            updateInput.value=""
            return
        }

        input1.value = array[updateIndex].user
        input2.value = array[updateIndex].batch
        input3.value = array[updateIndex].citi

        updateBtn.textContent = "Save"
        updateInput.value = ""
    }

    // Step 2: Click Save
    else {

        array[updateIndex].user = input1.value
        array[updateIndex].batch = input2.value
        array[updateIndex].citi = input3.value

        localStorage.setItem("arr", JSON.stringify(array))

        displayData()

        input1.value = ""
        input2.value = ""
        input3.value = ""

        updateBtn.textContent = "Update"
    }
}

// Initial load
displayData()