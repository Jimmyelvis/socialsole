import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import { loginUser, registerUser } from 'actions/authActions';
import { useModal } from 'context/modalContext';
import Modal from 'components/ui/Modal';
import { Login } from 'components/ui/Login';
import { Register } from 'components/ui/Register';

const Join_socialsole = ({ auth, loginUser, registerUser }) => {
    const [values, setValues] = useState({ name: '', email: '', password: '', password2: '', avatar: '' });
    const [modalTarget, setModalTarget] = useState(null);
    const { openModal, closeModal } = useModal();
    const modalOrigin = 'home-join';


    const onChange = (event) => setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
    const onLoginSubmit = (event) => {
        event.preventDefault();
        loginUser({ email: values.email, password: values.password });
    };
    const onRegisterSubmit = (event) => {
        event.preventDefault();
        registerUser(values);
    };
    const showAuth = (target) => {
        setModalTarget(target);
        openModal(modalOrigin);
    };

    return (
        <>
            <section className="join-socialsole" aria-label="Join SocialSole">
                <div className="join-socialsole__copy">
                    <h2>Join SocialSole Today</h2>
                    <p>Create an account to post your collection, follow sneaker fans, save release reminders, and never miss a drop.</p>
                </div>
                <div className="join-socialsole__actions">
                    <button type="button" className="home-button home-button--blue" onClick={() => showAuth('register')}>Sign Up</button>
                    <button type="button" className="home-button home-button--gold" onClick={() => showAuth('login')}>Sign In</button>
                </div>
            </section>
            <Modal selector="#modal" overlayColor="rgba(0, 0, 0, 0.7)" modalTarget={modalTarget} modalOrigin={modalOrigin}>
                {modalTarget === 'login' ? (
                    <Login onChange={onChange} onLoginSubmit={onLoginSubmit} password={values.password} email={values.email} />
                ) : (
                    <Register onChange={onChange} onRegisterSubmit={onRegisterSubmit} name={values.name} email={values.email} password={values.password} password2={values.password2} avatar={values.avatar} setvalues={setValues} values={values} />
                )}
            </Modal>
        </>
    );
};

const mapStateToProps = (state) => ({ auth: state.auth });

export default connect(mapStateToProps, { loginUser, registerUser })(Join_socialsole);
  