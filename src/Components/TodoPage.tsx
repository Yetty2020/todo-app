import { useState, useEffect } from 'react';
import InputForm, { TodoItem } from './InputForm';
import ItemList from './ItemList';
import FilterButtons from './FilterButtons'

function TodoPage() {
  // State to store the list of items
  

  const [items, setItems] = useState<TodoItem[]>(() => {
    // Initialize state from localStorage (if available)
    const savedItems = localStorage.getItem('todoItems');
    return savedItems ? JSON.parse(savedItems) : [];
  });
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  // Save to localStorage whenever items change
  useEffect(() => {
    localStorage.setItem('todoItems', JSON.stringify(items));
  }, [items]);

  // Handler for adding a new item
  const handleAddItem = (newItem: TodoItem) => {
    setItems(prevItems => [...prevItems, newItem]);
  };

  const handleToggleCompleted = (id: number) =>{
    setItems(prevItems => 
      prevItems.map(item => 
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  }
  const handleClearCompleted= () =>{
    setItems(prevItems => prevItems.filter(item => !item.completed));
  }

  const handleReorderItems = (reorderedItems: TodoItem[]) => {
    setItems(reorderedItems);
  };
  const handleDeleteItem = (id: number) =>{
    setItems(prevItems => prevItems.filter(items => items.id !== id))
  }
  const filteredItems = items.filter(item =>{
    if (filter === 'all') return true;
    if (filter === 'active') return !item.completed;
    if (filter === 'completed') return item.completed;
    return true; // Default case
  })
  // Calculate the number of active items
  const activeCount = items.filter(item => !item.completed).length;

  return (
    <div >
      
      <InputForm onAddItem={handleAddItem} />
      
      <ItemList  items={filteredItems} onToggleCompleted={handleToggleCompleted}  onDeleteItem={handleDeleteItem} onReorderItems={handleReorderItems} />
      {items.length > 0 && (
        <FilterButtons currentFilter={filter} onFilterChange={setFilter}
        onClearCompleted={handleClearCompleted}
        activeCount={activeCount} />)}
    </div>
  );
}

export default TodoPage;
