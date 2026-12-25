
let search = document.getElementById("search")
let send = document.getElementById("send")
let searchBtn = document.getElementById("searchBtn")
let taskList = document.getElementById("taskList")
let darkBtn = document.getElementById("darkBtn")
let body = document.getElementById("body")

let tasks = [
    "NOTE #1",
    "NOTE #2",
    "NOTE #3",
    "NOTE #4"
]


function showTasks() {

    taskList.innerHTML = ""

    let result = tasks.filter(function(item) {
        return item.toLowerCase().includes(search.value.toLowerCase())
    })

    result.forEach(function(item) {

        let box = document.createElement("div")

        box.className = "flex items-center gap-5 h-[75px] border-b border-[#bcb2ed] px-2"

       
        let check = document.createElement("input")

        check.type = "checkbox"

        check.className = "w-7 h-7 accent-[#7060f5] cursor-pointer"

       
        let h2 = document.createElement("h2")

        h2.innerText = item

        h2.className = "flex-1 text-xl font-bold"

        check.addEventListener("change", function() {

            if (check.checked) {

                h2.classList.add("line-through", "text-gray-400")

            } else {

                h2.classList.remove("line-through", "text-gray-400")

            }

        })

        
        let edit = document.createElement("button")

        edit.innerText = "✎"

        edit.className = "text-gray-400 text-2xl hover:text-[#7060f5]"

        edit.addEventListener("click", function() {

            let newName = prompt("Yangi NOTE nomini yozing:", item)

            if (newName != null && newName.trim() != "") {

                let index = tasks.indexOf(item)

                tasks[index] = newName.trim()

                showTasks()

            }

        })

       
        let del = document.createElement("button")

        del.innerText = "🗑"

        del.className = "text-gray-400 text-xl hover:text-red-500"

        del.addEventListener("click", function() {

            let answer = confirm("Siz shu NOTE'ni o'chirmoqchimisiz?")

            if (answer == true) {

                tasks = tasks.filter(function(name) {
                    return name != item
                })

                showTasks()

            }

        })

        
        box.appendChild(check)
        box.appendChild(h2)
        box.appendChild(edit)
        box.appendChild(del)

        taskList.appendChild(box)

    })

}


send.addEventListener("click", function() {

    showTasks()

})


searchBtn.addEventListener("click", function() {

    showTasks()

})


search.addEventListener("keydown", function(e) {

    if (e.key == "Enter") {

        showTasks()

    }

})


darkBtn.addEventListener("click", function() {

    body.classList.toggle("bg-[#f7f7f7]")
    body.classList.toggle("bg-[#171717]")

    body.classList.toggle("text-black")
    body.classList.toggle("text-white")

    if (body.classList.contains("bg-[#171717]")) {

        darkBtn.innerText = "☀"

    } else {

        darkBtn.innerText = "☾"

    }

})


showTasks()
