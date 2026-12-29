import {fireEvent, render, screen} from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

function basics(){
  fireEvent.change(screen.getByLabelText('Student alias *'),{target:{value:'Demo Student'}});
  fireEvent.change(screen.getByLabelText('Fictional email *'),{target:{value:'demo@example.test'}});
  fireEvent.change(screen.getByLabelText('Course *'),{target:{value:'BCA'}});
  fireEvent.click(screen.getByLabelText('CSE'));
}
test('valid demo review and reset',()=>{
  render(<App/>);basics();
  fireEvent.click(screen.getByLabelText('IT'));
  fireEvent.click(screen.getByRole('button',{name:'Review demo registration'}));
  expect(screen.getByRole('status')).toHaveTextContent('BCA');
  expect(screen.getByRole('status')).toHaveTextContent('CSE, IT');
  expect(screen.getByRole('status')).toHaveTextContent('no application was submitted');
  fireEvent.click(screen.getByRole('button',{name:'Reset form'}));
  expect(screen.getByLabelText('Student alias *')).toHaveValue('');
  expect(screen.getByLabelText('CSE')).not.toBeChecked();
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
});
test('missing required fields do not submit',()=>{
  render(<App/>);fireEvent.click(screen.getByRole('button',{name:'Review demo registration'}));
  expect(screen.getByRole('alert')).toHaveTextContent('fictional student name');
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
});
test('file validation rejects unsupported sample and allows cleared file',()=>{
  render(<App/>);basics();
  const photo = screen.getByLabelText('Sample image (optional)');
  fireEvent.change(photo,{target:{files:[new File(['sample'],'demo.txt',{type:'text/plain'})]}});
  fireEvent.click(screen.getByRole('button',{name:'Review demo registration'}));
  expect(screen.getByRole('alert')).toHaveTextContent('JPEG, PNG or WebP');
  fireEvent.change(photo,{target:{files:[]}});
  fireEvent.click(screen.getByRole('button',{name:'Review demo registration'}));
  expect(screen.getByRole('status')).toBeInTheDocument();
});
