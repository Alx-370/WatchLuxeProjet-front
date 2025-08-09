
import React from 'react'
import { IconButton, TextField, Stack } from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'

export default function QuantitySelector({ value, onChange, min=1, max=999 }: { value: number, onChange: (v:number)=>void, min?: number, max?: number }) {
  const set = (v:number) => onChange(Math.min(max, Math.max(min, v)))
  return (
    <Stack direction="row" spacing={1} alignItems="center">
      <IconButton onClick={()=>set(value-1)} aria-label="decrease" size="small"><RemoveIcon /></IconButton>
      <TextField size="small" type="number" inputProps={{ min, max }} value={value} onChange={e=>set(parseInt(e.target.value||'0',10))} sx={{ width: 80 }} />
      <IconButton onClick={()=>set(value+1)} aria-label="increase" size="small"><AddIcon /></IconButton>
    </Stack>
  )
}
