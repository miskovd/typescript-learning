const var1: string = "Var:"; 
const var2: number = 123;

const app = document.querySelector<HTMLDivElement>("#app");
if (app) {
  app.innerHTML = `<h1>${var1+var2}</h1>`;
}

let v1: any;
v1 = 1;
v1 = [];
v1 = {};
