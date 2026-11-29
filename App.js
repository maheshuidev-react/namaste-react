const parent = React.createElement("div", {id: "parent"},
    React.createElement("div", {id: "child"},
        React.createElement("h1", {id: "heading"}, "i am h1")
    )
)

console.log(parent)


const heading = React.createElement("h1", {id:"heading"}, "Hello React Again!")
console.log(heading)

const parent2 = React.createElement("div", {id:"parent1"}, [
    React.createElement("div",{id: "child1"}, [
        React.createElement("h1", {id:"heading1"}, "I am heading1"),
        React.createElement("h2",{id: "heading2"}, "i am heading 2")
    ]),
    React.createElement("div",{id:"child2"},[
        React.createElement("h1",{id:"heading3"}, "i am headind3"),
        React.createElement("h2",{id:"heading4"}, "i am heading 4")
    ])
])

const root = ReactDOM.createRoot(document.getElementById("root"))

root.render(parent2)