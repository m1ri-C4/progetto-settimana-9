import { Container, Button } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router';

const NotFound = () => {
	const navigate = useNavigate();
	const location = useLocation();

	return (
		<Container className='text-center py-3'>
			<h1>ERRORE 404</h1>
			<h3>
				La pagina <code>{location.pathname}</code> non esiste!
			</h3>
			<Button variant='success' onClick={() => navigate('/')}>
				Torna alla home
			</Button>
			<Button variant='outline-secondary' onClick={() => navigate(-1)}>
				Indietro
			</Button>
		</Container>
	);
};

export default NotFound;