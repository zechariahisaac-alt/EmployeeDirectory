
import { createRoot } from 'react-dom/client'
import './index.css'
import {RouterProvider} from 'react-router-dom'
import Router from './routes/Router.jsx'
import {Provider} from 'react-redux'
import store from './redux/store/store.jsx'
import { Toaster } from 'react-hot-toast';
 
createRoot(document.getElementById('root')).render(
 <>
     <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
        }}
      />
        <Provider store={store}>
            <RouterProvider router={Router} />
        </Provider>
    </>

)
