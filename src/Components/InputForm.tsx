import React, { useState } from 'react';


// Define the item structure
export interface TodoItem {
  id: number;
  text: string;
  completed: boolean;
}

interface InputFormProps {
  onAddItem: (item: TodoItem) => void;
}

const InputForm: React.FC<InputFormProps> = ({ onAddItem }) => {
  const [inputText, setInputText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (inputText.trim()) {
      // Create a new item with unique ID and the input text
      const newItem: TodoItem = {
        id: Date.now(), // Using timestamp as a simple unique ID
        text: inputText.trim(),
        completed: false //Default for not completed
      };
      
      // Send the new item to parent component
      onAddItem(newItem);
      
      // Clear the input field
      setInputText('');
    }
  };

  return (
    <div className='mb-8'>
      
      <form onSubmit={handleSubmit} className='flex items-center space-x-2 w-full'>
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Add todo"
          className='border-2 border-gray-300 outline-none rounded-md p-2 w-full  bg-white  shadow-md'
        />
        <button type="submit">Add </button>
      </form>
    </div>
  );
};

export default InputForm;
