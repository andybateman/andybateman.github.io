// Internet Explorer 4 only, it said. Two lines later, it works everywhere.
//Roll over Text


function Button(id, statext)
{
  this.text = statext
  this.id = id;
  this.url1 = id + '.htm';
  this.url2 = id + '_f.htm';
  this.obj = id + 'Object';
  eval(id + 'Object=this');

  this.imgOut = new Image();
  this.imgOut.src = 'images/' + id + '.gif';

  this.imgIn = new Image();
  this.imgIn.src = 'images/' + id + '_s.gif';

  this.imgTit = new Image();
  this.imgTit.src = 'images/' + id + '_h.gif';

  this.imgObj = document.all[id + 'Img'];

  this.imgObj.onmouseover = new Function('return ' + this.obj + '.over();');
  this.imgObj.onmouseout = new Function('return ' + this.obj + '.out();');
  this.imgObj.onclick = new Function('return ' + this.obj + '.click();');
}

Button.prototype.over = function ()
{
  this.imgObj.src = this.imgIn.src;
  top.window.status = this.imgObj.alt;

  footer = document.getElementById('divfooter').contentDocument.body;

  footer.oldInnerHTML = footer.innerHTML;
  footer.innerHTML = '<table width="100%" cellspacing=0 cellpadding=0 align="middle"><td><h1 align=center>' + this.imgObj.alt + '</h1></td><td align="center" width=310>' + this.text + '<br><br></td></table>';
}

Button.prototype.out = function ()
{
  this.imgObj.src = this.imgOut.src;
  top.window.status = '';

  footer = document.getElementById('divfooter').contentDocument.body;

  if (footer.oldInnerHTML)
    footer.innerHTML = footer.oldInnerHTML;
  else
    footer.innerHTML = '';
}
  
Button.prototype.click = function ()
{
  if (this.url1 && this.url1 != '')
    document.all['divportal'].src = this.url1;

  if (this.url2 && this.url2 != '')
    document.all['divfooter'].src = this.url2;
  
  document.all['divmarquee'].innerHTML = '<h2>' + this.text + '</h2>';

  document.all['divtitle'].src = this.imgTit.src;

}


