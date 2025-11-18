import React, { useState, useEffect } from 'react'

function App() {
const projectName = "Code2Work Dashboard"
const currentDate = new Date().toLocaleDateString()
let NombreDeNotifications = 3
let EstConnecte = true

// Exercice 6 & 7 :
const [NbDeTaches, setNbDeTaches] = useState<number>(0)
const [UserName, setUserName] = useState<string>('abdelh_a')
// Exercice 8 :
const [Score, setScore] = useState<number>(0)
// Exercice 10 :
const [Nom2, setNom2] = useState<string>('')
const [Mail, setMail] = useState<string>('')
const [Message, setMessage] = useState<string>('') 
const [NotifMessage, setNotifMessage] = useState<string>('')

// Exercice 11 :

  // Création de l'interface Utilisateur :
    interface Utilisateur {
      Nom: string
      Prenom: string
      Email: string
      Password: string
    }
  // Création de l'interface Project :

    const StatusProjet = {
      VIDE : '',
      TODO : "To do",
      INPROGRESS : "In progress",
      DONE : "Done"
    } as const

    type StatusProjet = typeof StatusProjet[keyof typeof StatusProjet]

    interface Project {
      nom: string
      auteur: string
      statut: StatusProjet
    }

  // Data du compte utilisateur de l'administrateur:
  const Mydata: Utilisateur = {
    Nom: 'ABDELHAFIZ',
    Prenom: 'Issa',
    Email: 'abdelh_a@etna-alternance.net',
    Password: ''
  }

  // Création du state Utilisateurs, initialisé avec les data du compte administrateur:
  const [Utilisateurs, setUtilisateurs] = useState<Utilisateur[]>([{
    Nom: Mydata.Nom,
    Prenom: Mydata.Prenom,
    Email: Mydata.Email,
    Password: Mydata.Password
  }])

// Exercice 12 :

  // Création du state Projects, initialisé avec 3 projets :
  const [Projets, setProjets] = useState<Project[]> ([
  {nom: "Les Misérables", auteur: "Victor Hugo", statut: StatusProjet.TODO},
  {nom: "L’Odyssée d’Ulysse", auteur: "Homère", statut: StatusProjet.INPROGRESS},
  {nom: "Le Corbeau et le Renard", auteur: "Jean de La Fontaine", statut: StatusProjet.DONE}
  ])

  // Création des states NewUtilisateur & NewProjet :

    const [NewUtilisateur, setNewUtilisateur] = useState<Utilisateur>({
      Nom: '',
      Prenom: '',
      Email: '',
      Password: ''
    })

    const [NewProjet, setNewProjet] = useState<Project>({
      nom: '',
      auteur: '',
      statut: StatusProjet.VIDE
    })

// Exercice 13 :

  const [Erreurs, setErreurs] = useState<Partial<Utilisateur>>({})

  // Création des conditions de validation de nouveaux comptes utilisateurs via la fonction ValidNewUtilisateur :
  const ValidNewUtilisateur = () => {
    const errors: Partial<Utilisateur> = {}

    if (!NewUtilisateur.Nom) errors.Nom = "Tu dois renseigner ton nom !"
    if (!NewUtilisateur.Prenom) errors.Prenom = "Tu dois renseigner ton prénom !"
    if(!NewUtilisateur.Email){errors.Email = "Tu dois renseigner ton adresse mail !"}
    else {const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(NewUtilisateur.Email)) {
      errors.Email = "Ton adresse mail n'est pas valide !"
    }}

    const Password = NewUtilisateur.Password
    const validations = [
      { test: Password.length >= 12, message: "12 caractères !" },
      { test: /[A-Z]/.test(Password), message: "Une majuscule !" },
      { test: /[a-z]/.test(Password), message: "Une minuscule !" },
      { test: /[^A-Za-z0-9]/.test(Password), message: "Un caractère spécial (&,.^'$/ etc.) !" }
    ]

    const messages = validations
      .filter(v => !v.test)
      .map(v => v.message)
      .join('\n')

    if (messages) {
      errors.Password = "Le mot de passe doit contenir au moins :\n" + messages
    }


    setErreurs(errors)
    return Object.keys(errors).length === 0
  }

  // Exercice 14 :
  useEffect(()=> {
    if (Utilisateurs.length > 1){
      let LastNewUtilisateur = Utilisateurs[Utilisateurs.length - 1]
      console.log(`Bienvenue dans le Code2Work; ${LastNewUtilisateur.Nom} Vient de créer un nouveau compte utilisateur`)
    }
    }, [Utilisateurs])
  useEffect(()=> {console.log("Notif Code2Work")})

  useEffect(() => {
    console.log('✅ Composant monté : Bienvenue sur le tableau de bord Code2Work !')
  }, [])

  useEffect(() => {
    console.log('🔁 Le composant a été re-rendu.')
  })


return (
  <div>
    <h1>Welcome to {projectName}</h1>
    <p>React app successfully running in {currentDate} 🎉</p>
    <p>Bonjour {Mydata.Prenom}, tu as {NombreDeNotifications} notifications !!</p>
    
    {/* exercice 4 */}
    {EstConnecte?(
      <p>Bienvenue {Mydata.Prenom}; Tu es connecté !!</p>
    ):(
      <>
      <p>Hello {Mydata.Prenom}; Tu n'es pas connecté !!</p>
      <p>Tu veux te connecter ??</p>
      </>
    )}

    {/* exercice 5 */}
    <h2>Liste des projets :</h2>
    <ul>
      {Projets.map((projet, index) => (
      <li key={index}>
        <strong>{projet.nom}</strong> — {projet.auteur} ({projet.statut})
      </li>
      ))} 
    </ul>

    <h2>Liste des utilisateurs :</h2>
    <ul>
      {Utilisateurs.map((user, index) => (
      <li key={index}
        style={{
        border: '1px solid #ccc',
        borderRadius: '8px',
        padding: '10px',
        marginBottom: '2px',
        backgroundColor: '#121111ff',
        listStyle: 'none'}}>
        <p><strong>{user.Nom} {user.Prenom} :</strong></p>
        <p style={{marginLeft: '20px', marginBottom: '2px'}}>
          Email: {user.Email};</p>
        <p style={{marginLeft: '20px', marginBottom: '2px'}}>
          Mot de passe: {user.Password}</p>
      </li>
      ))} 
    </ul>

    {/* exercice 6 & 7 & 9 */}
    <button onClick={() => setNbDeTaches(NbDeTaches +1)}>Rajouter une tâche complétée.</button>
    <p>{UserName} tu as complété : {NbDeTaches} tâches.</p>
    <input type="text"
    value={UserName}
    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUserName(e.target.value)}
    placeholder="Saisissez votre nouveau identifiant si vous voulez le modifier: "
    />

    {/* exercice 9 : Bouton permettant de réinitialiser le champ UserName ! */}
    <button onClick={() => setUserName('')}>Réinitialise ton identifiant.</button>


    {/* exercice 8 */}
    <button onClick={() => setScore(prevScore => prevScore +1)}>Augmente votre score de 1. </button>
    <p>Votre score est de : {Score}.</p>

    {/* exercice 10 */}
    
    <form
      style={{
        border: '1px solid #ccc',
        borderRadius: '8px',
        padding: '10px',
        marginBottom: '2px',
        backgroundColor: '#5a6278ff',
        listStyle: 'none'
      }}
    >

      <h2><u>Ajouter un nouveau message :</u></h2>

      <input type="text"
      value={Nom2}
      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNom2(e.target.value)}
      placeholder="Nom du destinataire : "
      />

      <input type="text"
      value={Mail}
      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setMail(e.target.value)}
      placeholder='Email du destinataire :'
      />

      <input type="text"
      value={Message}
      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setMessage(e.target.value)}
      placeholder='Rédige ton message :'
      />

      <p>Nom du destinataire : {Nom2}</p> 
      <p>Mail du destinataire : {Mail}</p>
      <p>message : {Message}</p>

      <button onClick={() =>{
        console.log("Message envoyé :", { Nom2, Mail, Message })
        setNotifMessage(`Message a destination de ${Nom2} envoyé !!`)

      }}>Envoyer</button>
      <p>{NotifMessage}</p>
    </form>

    {/* exercice 11 & 12 & 13 */}
    
    {/* Formulaire d'ajout d'utilisateur : */}
    <h2>Création, nouveau compte utilisateur :</h2>
    <form onSubmit={(e) =>{
      e.preventDefault()
      if (ValidNewUtilisateur()){
        console.log (NewUtilisateur)
        alert ("Félicitation 🎉🎉; Tu viens de créer un nouveau compte utilisateur !!")
        setNewUtilisateur({ Nom: '', Prenom: '', Email: '', Password: '' })
        setUtilisateurs([...Utilisateurs, NewUtilisateur])
        setErreurs({})
      }
      }}>

      <input type="text"
        value={NewUtilisateur.Nom}
        onChange={(e) => setNewUtilisateur({ ...NewUtilisateur, Nom: e.target.value })}
        placeholder='Ton nom :'
      />
      {Erreurs.Nom && <p style={{ color: 'red' }}>{Erreurs.Nom}</p>}

      <input type="text"
        value={NewUtilisateur.Prenom}
        onChange={(e) => setNewUtilisateur({ ...NewUtilisateur, Prenom: e.target.value})}
        placeholder='Ton prénom :'
      />
      {Erreurs.Prenom && <p style={{ color: 'red' }}>{Erreurs.Prenom}</p>}

      <input type="email"
        value={NewUtilisateur.Email}
        onChange={(e) => setNewUtilisateur({ ...NewUtilisateur, Email: e.target.value})}
        placeholder='Ton adresse mail :'
      />
      {Erreurs.Email && <p style={{ color: 'red' }}>{Erreurs.Email}</p>}

      <input type="password"
        value={NewUtilisateur.Password}
        onChange={(e) => setNewUtilisateur({ ...NewUtilisateur, Password: e.target.value})}
        placeholder='Ton mot de passe :'
      />
      {Erreurs.Password && <p style={{ color: 'red' }}>{Erreurs.Password}</p>}

      <button type="submit">Valider</button>

    </form>


    {/* Formulaire d'ajout de projets : */}
    <h2>Ajout de projets :</h2>
    <form onSubmit={(e) =>{e.preventDefault()
    if (NewProjet.nom && NewProjet.auteur && NewProjet.statut){
      setProjets([...Projets, NewProjet])
      setNewProjet({ nom: '', auteur: '', statut: StatusProjet.VIDE })
    } else {alert("Tu dois remplir tous les champs avant de valider !")}
    }}>

      <input type="text"
        value={NewProjet.nom}
        onChange={(e) => setNewProjet({  ...NewProjet, nom: e.target.value})}
        placeholder="Nom du projet :"
      />

      <input type="text"
        value={NewProjet.auteur}
        onChange={(e) => setNewProjet({  ...NewProjet, auteur: e.target.value})}
        placeholder= "Nom de l'auteur :"
      />

      <select
        value={NewProjet.statut}
        onChange={(e) => setNewProjet({  ...NewProjet, statut: e.target.value as StatusProjet})}
      >
        <option value={StatusProjet.VIDE}>Choisi un statut:</option>
        {Object.values(StatusProjet)
        .filter((statut) => statut !== StatusProjet.VIDE)
        .map((statut) =>(<option key={statut} value={statut}>{statut}</option>))
        }
      </select>

      <button type="submit">Ajouter</button>

    </form>

  </div>
)
}

export default App
