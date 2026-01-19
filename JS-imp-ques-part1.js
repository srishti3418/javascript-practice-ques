// 1. Portal in react: This is used to render a component children into a DOM node outside of parents hierarchy using ReactDOM.createPortal.
// It's useful modals, tooltip, dialog, dropdown etc where markup needs to escape parent's z-index and stylings

// import React from "react";
// import ReactDOM from "react-dom";

// function BasicPortal({children}){
//     const portalRoot = document.getElementById('portal-root');
//     return ReactDOM.createPortal(children, portalRoot);
// }

// function App () {
//     return (
//         <div>
//             <h1>Main App</h1>
//             <BasicPortal>
//                 <div>This content is rendered in the portal!</div>
//             </BasicPortal>
//         </div>
//     );
// }

// //Main index file
// <body>
//     <div id="root"></div>
//     <div id="portal-root"></div>
// </body>

//2. How to implement infinite scroll in ReactJS? in machine-coding folder
