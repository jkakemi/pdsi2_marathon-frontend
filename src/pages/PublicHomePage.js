import React from 'react';
import { Link } from 'react-router-dom';
import heroImage from '../assets/logomaratona.png';
import pizza from '../assets/maratonapizza++.jpg';
import mineira from '../assets/mineira.jpg';
import { useAuth } from '../context/AuthContext';
import AnimatedSection from '../components/AnimatedSection';
import './PublicHomePage.css';

const PublicHomePage = () => {
    const { token } = useAuth();

    return (
        <>
            <div style={{ 
                backgroundColor: '#1a1a3a', 
                color: 'white', 
                padding: '50px 80px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                minHeight: 'calc(80vh - 70px)'
            }}>
                <div style={{ flex: 1 }}>
                    <h1 style={{ fontSize: '3.5rem', margin: '10px 0' }}>Projeto de Programação Competitiva</h1>
                    <p style={{ fontSize: '1.2rem', borderTop: '1px solid #555', paddingTop: '10px', display: 'inline-block' }}>
                        Universidade Federal de Uberlândia UFU-MC
                    </p>
                    
                    <div style={{marginTop: '40px'}}>
                        {token ? (
                             <Link to="/home">
                                <button className="btn btn-primary" style={{backgroundColor: 'white', color: '#1a1a3a'}}>
                                    Acessar Painel
                                </button>
                            </Link>
                        ) : (
                             <Link to="/register">
                                <button className="btn btn-primary" style={{backgroundColor: 'white', color: '#1a1a3a'}}>
                                    Cadastre-se
                                </button>
                            </Link>
                        )}
                    </div>
                </div>
                <div style={{ flex: 1, textAlign: 'center' }}>
                    <img src={heroImage} alt="Estudantes programando" style={{ maxWidth: '100%', height: 'auto' }} />
                </div>
            </div>

            <main className="public-content-wrapper">
                
                <AnimatedSection>
                    <section className="public-section">
                        <div className="two-column-layout">
                            <div>
                                <h2>Quem somos nós?</h2>
                                <p style={{lineHeight: '1.6'}}>
                                    O Projeto de Programação Competitiva UFU-MC é uma iniciativa do curso de Sistemas de Informação da Universidade Federal de Uberlândia (Campus Monte Carmelo) voltada para o desenvolvimento e aprimoramento de habilidades na resolução de problemas algorítmicos. Esse projeto tem como objetivo preparar alunos para participarem de competições de programação, como a Maratona de Programação da SBC e outras competições internacionais, como o ICPC (International Collegiate Programming Contest).
                                </p>
                            </div>
                            <div>
                                <img src={pizza} alt="Nossa equipe" className="content-image" />
                            </div>
                        </div>
                    </section>
                </AnimatedSection>

                <AnimatedSection>
                    <div style={{backgroundColor: '#f9f9f9', width: '100%'}}>
                        <section className="public-section">
                            <div className="two-column-layout">
                                <div>
                                    <img src={mineira} alt="Nossa equipe" className="content-image" />
                                </div>
                                <div>
                                    <h2>Como funciona?</h2>
                                    <p style={{lineHeight: '1.6'}}>
                                        Trata-se de uma competição em equipes de 3 pessoas que tentarão resolver o maior número de problemas que conseguir utilizando apenas 1 computador.
                                    </p>
                                    <ul style={{lineHeight: '1.8', paddingLeft: '20px'}}>
                                        <li>Ganha a equipe que resolve mais problemas.</li>
                                        <li>Em caso de empate, ganha quem fez em menor tempo.</li>
                                        <li>A correção é feita em tempo real. Caso sua resposta seja julgada incorreta, você é penalizado em tempo e tem a oportunidade de reenviar o problema, caso esteja certo, o placar é atualizado e mostra os problemas que você deixou de acertar.</li>
                                    </ul>
                                </div>
                            </div>
                        </section>
                    </div>
                </AnimatedSection>

                <AnimatedSection>
                    <section className="public-section">
                        <h2>Por que participar?</h2>
                        <p style={{lineHeight: '1.6'}}>
                            <strong>Por que um bom desempenho nesta competição seria um diferencial no seu currículo?</strong>
                            <br/>
                            Um bom maratonista sabe trabalhar em equipe, afinal, são 3 pessoas em apenas um computador, portanto vai bem a equipe que souber se comunicar e delegar melhor as tarefas que surgem.
                            <br/><br/>
                            Também deve saber trabalhar sob pressão, não só por ter pouco tempo para fazer os problemas mas também saber controlar os nervos para não cometer erros que podem custar posições preciosas no placar final.
                        </p>
                    </section>
                </AnimatedSection>
            </main>
        </>
    );
};

export default PublicHomePage;