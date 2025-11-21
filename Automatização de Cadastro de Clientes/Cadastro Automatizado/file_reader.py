import pandas as pd

def ler_ods(caminho_arquivo, planilha=0):
    """
    Lê um arquivo .ods e retorna um DataFrame
    
    Args:
        caminho_arquivo (str): Caminho para o arquivo .ods
        planilha (str/int): Nome ou índice da planilha (padrão: primeira planilha)
    """
    try:
        # Lê o arquivo .ods
        df = pd.read_excel(caminho_arquivo, sheet_name=planilha, engine='odf')
        print(f"Arquivo .ods lido com sucesso!")
        print(f"Planilha: {planilha}")
        print(f"Dimensões: {df.shape} linhas x {df.shape[1]} colunas")
        return df
        
    except FileNotFoundError:
        print(f"Erro: Arquivo '{caminho_arquivo}' não encontrado.")
        return None
    except Exception as e:
        print(f"Erro ao ler arquivo .ods: {e}")
        return None