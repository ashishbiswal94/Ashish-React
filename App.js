const heading = React.createElement('h1', {id:'heading'}, 'Hello Ashish from React');
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(heading);
console.log(heading); // typesof heading is an object