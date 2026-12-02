import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import Button from './Button'

describe('Button', () => {
  it('показывает текст и вызывает обработчик при нажатии', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()

    render(<Button onClick={handleClick}>В корзину</Button>)

    await user.click(screen.getByRole('button', { name: 'В корзину' }))

    expect(handleClick).toHaveBeenCalledOnce()
  })
})