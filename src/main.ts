import './style.css'

const copyButton = document.querySelector<HTMLButtonElement>('#copy-command')
const command = document.querySelector<HTMLElement>('#terminal-command')
const copyStatus = document.querySelector<HTMLElement>('#copy-status')

if (copyButton && command && copyStatus && navigator.clipboard) {
  copyButton.hidden = false

  copyButton.addEventListener('click', async () => {
    copyStatus.textContent = ''

    try {
      await navigator.clipboard.writeText(command.textContent)
      copyStatus.textContent = 'Command copied.'
    } catch {
      copyStatus.textContent = 'Select the command to copy it.'
    }
  })
}
