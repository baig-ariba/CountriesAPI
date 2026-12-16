let toggle: boolean = false;
const tButton = document.querySelector<HTMLButtonElement>(".lightMode");

export function toggleFunction(){
    if(!tButton){
        throw new Error("Button not working");
    }
    toggle = !toggle;
    tButton.classList.toggle("true", toggle);
    document.body.classList.toggle("true", toggle);
    tButton.textContent = toggle ? "Dark Mode" : "Light Mode";
}