// Contact.jsx
import './Contact.css' // подключаем CSS, который я дам ниже

const Contact = () => {
	return (
		<div className='contact-page'>
			<h1>Свяжитесь с нами</h1>
			<p>Есть вопросы или предложения? Мы всегда рады вашим сообщениям!</p>

			<form className='contact-form' onSubmit={e => e.preventDefault()}>
				<input type='text' placeholder='Ваше имя' required />
				<input type='email' placeholder='Ваш Email' required />
				<textarea placeholder='Ваше сообщение' required></textarea>
				<button type='submit'>Отправить</button>
			</form>

			<div className='contact-info'>
				<div className='info-item'>
					<h3>📧 Email</h3>
					<p>imanmaratov09@cartoonworld.com</p>
				</div>
				<div className='info-item'>
					<h3>📍 Адрес</h3>
					<p>Бишкек, Кыргызстан</p>
				</div>
				<div className='info-item'>
					<h3>📞 Телефон</h3>
					<p>+996 707 777 770</p>
				</div>
			</div>
		</div>
	)
}

export default Contact
