import React from 'react'

interface FilterButtonsProps{
    currentFilter: 'all'| 'active' | 'completed';
    onFilterChange: (filter: 'all' | 'active' | 'completed') => void;
    onClearCompleted: () => void; //to clear completed items
    activeCount: number; //to show active items count
}

    const FilterButtons: React.FC<FilterButtonsProps> = ({ currentFilter, onFilterChange, onClearCompleted, activeCount }) => {
        return(
            <div> 
              <div className=" hidden md:flex space-x-4 my-4">
                <span className="text-[var(--dark-greyish-blue)]">{activeCount} {activeCount === 1 ? 'item' : 'items'} left</span>
      <button
        onClick={() => onFilterChange('all')}
        className={`cursor-pointer ${currentFilter === 'all' ? ' text-blue-600' : 'text-[var(--dark-greyish-blue)] '} hover:text-[(--very-dark-desaturated-blue)]`}
      >
        All
      </button>
      <button
        onClick={() => onFilterChange('active')}
        className={` cursor-pointer ${currentFilter === 'active' ? ' text-blue-600' : 'text-[var(--dark-greyish-blue)] '} hover:text-[(--very-dark-desaturated-blue)]`}
      >
        Active
      </button>
      <button
        onClick={() => onFilterChange('completed')}
        className={`cursor-pointer hover:text-[(--very-dark-desaturated-blue)] ${currentFilter === 'completed' ? ' text-blue-600' : 'text-[var(--dark-greyish-blue)] '} `}
      >
        Completed
      </button>
      <button onClick={onClearCompleted} className={`cursor-pointer text-[var(--dark-greyish-blue)] hover:text-[var(--very-dark-desaturated-blue)]`}>Clear Completed</button>
    </div>

    {/* for the mobile view */}
    <div className=" md:hidden flex flex-col  gap-4">

      <div className='flex items-center justify-between w-full'>

      <span className=" text-[var(--dark-greyish-blue)]">{activeCount} {activeCount === 1 ? 'item' : 'items'} left</span>
      <button onClick={onClearCompleted} className={`cursor-pointer text-[var(--dark-greyish-blue)] hover:text-[(--very-dark-desaturated-blue)]`}>Clear Completed</button>

      </div>

      <div className='flex justify-between items-center w-full'>
      <button
        onClick={() => onFilterChange('all')}
        className={`cursor-pointer ${currentFilter === 'all' ? ' text-blue-600' : 'text-[var(--dark-greyish-blue)] '} hover:text-red-50`}
      >
        All
      </button>
      <button
        onClick={() => onFilterChange('active')}
        className={` cursor-pointer ${currentFilter === 'active' ? ' text-blue-600' : 'text-[var(--dark-greyish-blue)] '} hover:text-[(--very-dark-desaturated-blue)]`}
      >
        Active
      </button>
      <button
        onClick={() => onFilterChange('completed')}
        className={`cursor-pointer hover:text-[(--very-dark-desaturated-blue)] ${currentFilter === 'completed' ? ' text-blue-600' : 'text-[var(--dark-greyish-blue)] '} `}
      >
        Completed
      </button>


      </div>
                
      
      
    </div>
            </div>
        )
    }


export default FilterButtons;
