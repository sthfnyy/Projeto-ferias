class EmailAlreadyExistsError(Exception):
    def __init__(self) -> None:
        super().__init__("Já existe uma conta cadastrada com este e-mail.")
