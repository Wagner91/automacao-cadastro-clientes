from datetime import datetime
# funcoes.py

def dateTo_dma(data):
    data_original = data  # "1987-09-18 00:00:00"
    
    # Converte de "YYYY-MM-DD HH:MM:SS" para "DD/MM/AAAA"
    data_obj = datetime.strptime(data_original, "%Y-%m-%d %H:%M:%S")
    data_convertida = data_obj.strftime("%d/%m/%Y")  # Converte para "18/09/1987"
    return data_convertida

def remove_ddd(telefone_original):
    try:
        telefone_str = str(telefone_original).strip()
        telefone_limpo = ''.join(filter(str.isdigit, telefone_str))

        if len(telefone_limpo) >= 10:
            numero = telefone_limpo[2:]  # Remove DDD
        else:
            numero = telefone_limpo  # Retorna o número original se não tiver DDD    
        
        return numero
            
    except Exception as e:
        print(f"Erro: {e}")
        return str(telefone_original)

