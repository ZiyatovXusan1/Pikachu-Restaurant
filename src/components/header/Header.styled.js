import styled from "styled-components";

export const Container = styled.div`
  max-width: 1400px;
  margin: auto;
  padding: 20px 0;
  display: flex;
  gap: 20px;
  font-family:
    system-ui,
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    Roboto,
    Oxygen,
    Ubuntu,
    Cantarell,
    "Open Sans",
    "Helvetica Neue",
    sans-serif;
`;

// ! Header
export const HeaderStyle = styled.div`
  display: flex;
  justify-content: space-between;
  flex-direction: column;
  max-height: 800px;
  height: 100%;
  h1 {
    color: white;
    cursor: pointer;
  }
`;

export const Flex = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-direction: column;
  padding: 5px;
  &:hover {
    background-color: rgba(0, 0, 0, 0.414);
    border-radius: 10px;
    cursor: pointer;
  }
  h2 {
    color: white;
    font-size: 15px;
  }
  img {
    width: 40px;
    height: 40px;
  }
`;
export const MainStyle = styled.div`
  background-color: rgba(0, 0, 0, 0.589);
  border-radius: 10px;
  padding: 20px;
  max-width: 950px;
  width: 100%;
`;
export const FlexMain = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 100px;
  input {
    background-color: black;
    border-radius: 10px;
    max-width: 250px;
    width: 100%;
    height: 40px;
    border: none;
    padding: 5px 10px;
  }
  div {
    display: flex;
    flex-direction: column;
    gap: 10px;
    h1 {
      color: white;
    }
    color: wheat;
  }
`;

export const ItemsCont = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  button {
    padding: 5px 10px;
    border-radius: 7px;
    border: none;
    color: white;
    background: #1e1e2f;
    margin-top: 10px;
    &:hover {
      background-color: black;
    }
  }
`;
export const ItemStyle = styled.div`
  border-radius: 10px;
  padding: 10px;
  background-color: rgba(0, 0, 0, 0.695);
  h1 {
    color: white;
    font-size: 16px;
  }
  h2 {
    color: red;
    font-size: 14px;
  }
  p {
    color: grey;
    font-size: 12px;
  }
  img {
    width: 188px;
    height: 150px;
    border-radius: 10px;
  }
`;
export const BillsCont = styled.div`
  background-color: transparent;
  padding: 10px;
`;
export const FlexBill = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 50px;
  align-items: center;
  div {
    display: flex;
    flex-direction: column;
    gap: 10px;
    h1 {
      color: white;
    }
    p {
      color: wheat;
      font-size: 12px;
    }
  }
  button {
    border-radius: 10px;
    max-width: 100px;
    width: 100%;
    max-height: 60px;
    height: 100%;
    padding: 10px 15px;
    color: white;
    border: none;
    background-color: black;
  }
`;
export const ClickedItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;
export const ClickedStyle = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  background: black;
  padding: 10px 15px;
  border-radius: 12px;

  img {
    width: 60px;
    height: 60px;
    object-fit: cover;
    border-radius: 10px;
  }

  h1 {
    font-size: 16px;
    color: white;
    margin: 0;
  }

  .flex {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 5px;

    p {
      color: #ff6b6b;
      font-weight: bold;
      margin: 0;
    }

    h3 {
      color: #aaa;
      font-size: 12px;
      margin: 0;
    }
  }
`;

export const Total = styled.div `
    background: #1e1e2f;
  margin-top: 20px;
  padding: 20px;
  border-radius: 12px;

  .row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;

    p {
      color: #aaa;
      margin: 0;
    }

    h3 {
      color: white;
      margin: 0;
    }
  }

  .total {
    margin-top: 10px;

    h2 {
      color: white;
      font-size: 20px;
    }
  }

  .line {
    border-top: 1px dashed #444;
    margin: 15px 0;
  }

  button {
    width: 100%;
    margin-top: 15px;
    padding: 12px;
    background: #ff5c5c;
    border: none;
    border-radius: 10px;
    color: white;
    font-weight: bold;
    cursor: pointer;

    &:hover {
      background: #ff3b3b;
    }
  }

`
export const RightSide = styled.div`
  width: 350px;
  display: flex;
  flex-direction: column;
  padding: 20px;
`;