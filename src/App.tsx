import { useState } from 'react';
import { InputField } from './components/InputField/InputField';
import { DataTable } from './components/DataTable/DataTable';

// Mock data for the DataTable demo
const tableData = [
    { id: 1, name: 'John Doe', age: 32, city: 'New York' },
    { id: 2, name: 'Jane Smith', age: 28, city: 'London' },
    { id: 3, name: 'Sam Green', age: 45, city: 'Paris' },
    { id: 4, name: 'Alice Brown', age: 23, city: 'Tokyo' },
];

const tableColumns = [
    { key: 'name' as const, title: 'Name', sortable: true },
    { key: 'age' as const, title: 'Age', sortable: true },
    { key: 'city' as const, title: 'City' },
];


function App() {
  const [inputValue, setInputValue] = useState('');

  return (
    <main className="min-h-screen bg-gray-100 p-4 sm:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800">Component Demo Page</h1>
          <p className="text-gray-600 mt-2">Showcasing the InputField and DataTable components.</p>
        </header>

        {/* --- InputField Demo --- */}
        <section className="bg-white p-6 rounded-lg shadow-md mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-gray-700 border-b pb-2">InputField Examples</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <InputField
                label="Your Name"
                placeholder="e.g., Jane Doe"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                helperText="Please enter your full name."
              />
            </div>
            <div>
              <InputField
                label="Email Address"
                placeholder="you@example.com"
                invalid={true}
                errorMessage="This email address is not valid."
                defaultValue="invalid-email"
              />
            </div>
          </div>
        </section>

        {/* --- DataTable Demo --- */}
        <section className="bg-white p-6 rounded-lg shadow-md">
           <h2 className="text-2xl font-semibold mb-6 text-gray-700 border-b pb-2">DataTable Example</h2>
           <DataTable
             columns={tableColumns}
             data={tableData}
             selectable={true}
             onRowSelect={(selected) => {
                console.log("Selected rows:", selected);
             }}
           />
        </section>
      </div>
    </main>
  );
}

export default App;