from selenium import webdriver
from datetime import datetime
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from funcoes import dateTo_dma, remove_ddd
import pandas as pd
import time
import os
from file_reader import ler_ods
import re

# Inicia o navegador
driver = webdriver.Chrome()

# CORREÇÃO 1: Caminho absoluto para arquivo local
caminho_html = os.path.abspath("Automatização de Cadastro de Clientes/Pagina de Cadastro/index.html")
driver.get(f"file:///{caminho_html}")

# CORREÇÃO 2: Caminho corrigido para o ODS
caminho_ods = os.path.abspath("Automatização de Cadastro de Clientes/Ressources/sheet/Lista Clientes.ods")
dados = ler_ods(caminho_ods, planilha=0)

if dados is not None:
    for indice, linha in dados.iterrows():
        # CORREÇÃO 3: Remove a limitação do indice == 4 (processa todas as linhas)
        # ou mantenha se quiser apenas uma linha específica
        
        #if indice == 4:  # Se quiser apenas a 5ª linha, mantenha esta condição
            
            
            try:

                nome = str(dados.iloc[indice, 0])  # pega o nome da primeira coluna
                cpf = str(dados.iloc[indice, 1])  # pega o cpf da segunda coluna
                nascimento = str(dados.iloc[indice, 2])  # pega a data de nacimento da terceira colununa
                telefone = str(dados.iloc[indice, 3])  # pega o telefone da quarta coluna
                email = str(dados.iloc[indice, 4])  # pega o tolefone da quinta coluna

                # CORREÇÃO 4: Adiciona wait para elemento carregar
                text_box = WebDriverWait(driver, 10).until(
                    EC.presence_of_element_located((By.ID, "nome"))
                )
                
                # Limpa o campo antes de preencher
                text_box.clear()
                
                nome = str(dados.iloc[indice, 0])  # pega o nome da primeira coluna

                # Preenche o campo
                text_box.send_keys(nome)

                text_box = driver.find_element(By.ID, "cpf")
                text_box.clear()
                text_box.send_keys(cpf)
                time.sleep(1)

                text_box = driver.find_element(By.ID, "nascimento")
                text_box.clear()
                nascimento = dateTo_dma(nascimento)     
                text_box.send_keys(nascimento)
                time.sleep(1)

                text_box = driver.find_element(By.ID, "telefone")
                text_box.clear()
                telefone = remove_ddd(telefone)
                text_box.send_keys(telefone)
                time.sleep(1)

                text_box = driver.find_element(By.ID, "email")
                text_box.clear()
                text_box.send_keys(email)
                time.sleep(1)

                submit = driver.find_element(By.CLASS_NAME, "btn-submit")
                submit.click()


                WebDriverWait(driver, 10).until(EC.visibility_of_element_located((By.ID, "successModal")))
    
                # Clica no botão "Continuar" pela classe
                botao_continuar = WebDriverWait(driver, 10).until(EC.element_to_be_clickable((By.CLASS_NAME, "btn-close")))
                time.sleep(3)  #
                botao_continuar.click(),
            

            except Exception as e:
                print(f"Erro ao processar a linha {indice}: {e}")
                


# Mantém o navegador aberto para ver o resultado
input("Pressione ENTER para fechar o navegador...")
driver.quit()