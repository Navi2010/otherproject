import React from 'react';
import ReactDOM from 'react-dom/client';

class App extends React.Component {
  render() {
    const tableHTML = `
      <table border="1" cellpadding="5">
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Email</th><th>Phone</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>101</td><td>Some One</td><td>someone@example.com</td><td>555-1234</td>
          </tr>
          <tr>
            <td>102</td><td>Navya Shah</td><td>navya@example.com</td><td>555-5678</td>
          </tr>
          <tr>
            <td>103</td><td>Another Name</td><td>anothername@example.com</td><td>555-8765</td>
          </tr>
        </tbody>
      </table>
    `;

    return (
      <div>
        <h2>Customer Details</h2>
        <div dangerouslySetInnerHTML={{ __html: tableHTML }} />
      </div>
    );
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
