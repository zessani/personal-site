var allProjects = []

function makeLink(text, url){
  var link = document.createElement('a')
  link.textContent = text
  link.href = url
  link.target = '_blank'
  link.rel = 'noopener'
  return link
}

function makeCard(project){
  var card = document.createElement('article')
  card.className = 'card'

  var title = document.createElement('h3')
  title.textContent = project.name
  card.appendChild(title)

  var meta = document.createElement('p')
  meta.className = 'meta'
  meta.textContent = project.event + ' · ' + project.date
  card.appendChild(meta)

  var description = document.createElement('p')
  description.textContent = project.description
  card.appendChild(description)

  var tagList = document.createElement('ul')
  tagList.className = 'chips'
  for(var i = 0; i < project.tags.length; i++){
    var tag = document.createElement('li')
    tag.className = 'chip'
    tag.textContent = project.tags[i]
    tagList.appendChild(tag)
  }
  card.appendChild(tagList)

  var links = document.createElement('div')
  links.className = 'card-links'
  links.appendChild(makeLink('GitHub', project.github))
  if(project.demo !== ''){
    links.appendChild(makeLink('Demo', project.demo))
  }
  card.appendChild(links)

  return card
}

function showMessage(text){
  var grid = document.getElementById('project-grid')
  var message = document.createElement('p')
  message.className = 'message'
  message.textContent = text
  grid.appendChild(message)
}

function hasTag(project, tag){
  for(var i = 0; i < project.tags.length; i++){
    if(project.tags[i] === tag){
      return true
    }
  }
  return false
}

// Rebuild the grid with only the projects that match the tag
function showProjects(tag){
  var grid = document.getElementById('project-grid')
  grid.innerHTML = ''
  var count = 0
  for(var i = 0; i < allProjects.length; i++){
    if(tag === 'All' || hasTag(allProjects[i], tag)){
      grid.appendChild(makeCard(allProjects[i]))
      count = count + 1
    }
  }
  if(count === 0){
    showMessage('No projects with that tag yet.')
  }
}

function setupFilters(){
  var buttons = document.querySelectorAll('.filter')
  for(var i = 0; i < buttons.length; i++){
    buttons[i].addEventListener('click', function(){
      for(var j = 0; j < buttons.length; j++){
        buttons[j].classList.remove('active')
        buttons[j].setAttribute('aria-pressed', 'false')
      }
      this.classList.add('active')
      this.setAttribute('aria-pressed', 'true')
      showProjects(this.textContent)
    })
  }
}

function loadProjects(){
  fetch('projects.json')
    .then(function(response){
      if(!response.ok){
        throw new Error('Could not load projects')
      }
      return response.json()
    })
    .then(function(data){
      allProjects = data
      showProjects('All')
    })
    .catch(function(){
      document.getElementById('filters').style.display = 'none'
      document.getElementById('project-grid').innerHTML = ''
      showMessage('Projects could not be loaded right now. You can find them on GitHub at github.com/zessani.')
    })
}

function setTheme(theme){
  var button = document.getElementById('theme-toggle')
  var label = document.getElementById('theme-label')
  if(theme === 'dark'){
    document.body.classList.add('dark')
    label.textContent = 'Light'
    button.setAttribute('aria-pressed', 'true')
  }
  else{
    document.body.classList.remove('dark')
    label.textContent = 'Dark'
    button.setAttribute('aria-pressed', 'false')
  }
  localStorage.setItem('theme', theme)
}

function toggleTheme(){
  if(document.body.classList.contains('dark')){
    setTheme('light')
  }
  else{
    setTheme('dark')
  }
}

// Light mode is the default unless dark was saved last visit
if(localStorage.getItem('theme') === 'dark'){
  setTheme('dark')
}
document.getElementById('theme-toggle').addEventListener('click', toggleTheme)

document.getElementById('year').textContent = new Date().getFullYear()

setupFilters()
loadProjects()
