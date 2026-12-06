import '@shared/styles/global.css'
import '@shared/styles/tokens.css'
import { I18nProvider } from '@app/providers/I18nProvider'
import { MainPage } from '@pages/MainPage'
import { Background } from '@shared/ui/background/Background'

function App() {

  return (
    <I18nProvider>
    <Background></Background>
    <MainPage></MainPage>
    </I18nProvider>
  )
}

export default App
