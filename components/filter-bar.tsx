'use client'

import { Search, X } from 'lucide-react'
import { useState } from 'react'

interface FilterOption {
  id: string
  label: string
  count?: number
}

interface FilterBarProps {
  onSearch: (query: string) => void
  filters: Record<string, FilterOption[]>
  onFilterChange: (filterKey: string, selected: string[]) => void
  searchPlaceholder?: string
}

export function FilterBar({ onSearch, filters, onFilterChange, searchPlaceholder = 'Search...' }: FilterBarProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilters, setActiveFilters] = useState<Record<string, string[]>>({})

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    onSearch(query)
  }

  const handleFilterToggle = (filterKey: string, optionId: string) => {
    const current = activeFilters[filterKey] || []
    const updated = current.includes(optionId) ? current.filter((id) => id !== optionId) : [...current, optionId]
    const newFilters = { ...activeFilters, [filterKey]: updated }
    setActiveFilters(newFilters)
    // Pass flat array to parent which assumes it gets all active filter IDs
    onFilterChange(filterKey, Object.values(newFilters).flat())
  }

  const clearFilters = () => {
    setActiveFilters({})
    setSearchQuery('')
    onFilterChange('', [])
    onSearch('')
  }

  const hasActiveFilters = Object.values(activeFilters).some((arr) => arr.length > 0) || searchQuery.length > 0

  return (
    <div className="space-y-4 bg-card border border-border rounded-2xl p-4 shadow-sm">
      <div className="flex items-center gap-3 flex-col md:flex-row">
        <div className="flex-1 w-full relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
          <input
            type="text"
            placeholder={searchPlaceholder}
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-border rounded-lg bg-muted text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary transition-all"
          />
        </div>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg border border-border bg-card hover:bg-muted transition-colors font-medium whitespace-nowrap"
          >
            <X className="w-4 h-4" />
            Clear Filters
          </button>
        )}
      </div>

      {Object.keys(filters).length > 0 && (
        <div className="flex flex-wrap gap-2 pt-2 border-t border-border">
          {Object.entries(filters).map(([filterKey, options]) => (
            <div key={filterKey} className="flex flex-wrap gap-2">
              {options.map((option) => (
                <button
                  key={option.id}
                  onClick={() => handleFilterToggle(filterKey, option.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-150 ${
                    activeFilters[filterKey]?.includes(option.id)
                      ? 'bg-secondary text-secondary-foreground shadow-sm'
                      : 'bg-muted text-foreground/70 hover:bg-muted/80 hover:text-foreground'
                  }`}
                >
                  {option.label}
                  {option.count && <span className="ml-1.5 opacity-70">({option.count})</span>}
                </button>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
